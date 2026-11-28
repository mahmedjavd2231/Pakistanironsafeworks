'use client';

import React, { useMemo, useState } from 'react';
import { useDocumentOperation, useFormValue, type StringInputProps } from 'sanity';
import { Badge, Box, Button, Card, Flex, Stack, Text, TextArea, TextInput } from '@sanity/ui';
import { PRESETS, DEFAULT_PRESET_ID } from '@/lib/theme/options';
import { resolveTheme, type BrandKitInput } from '@/lib/theme/resolve';
import { rgbToHex } from '@/lib/theme/color';
import { CSV_FIELDS, CSV_HEADER, colorsToCsv, parseColorsCsv, presetToCsv } from '@/lib/theme/csv';

/**
 * "Colours as CSV" box on the Designer page.
 * - Every preset is shown as one line of hex codes with "Use this preset" and "Copy".
 * - "Paste your own" accepts 5 hex codes (main, background, highlight, button, whatsapp)
 *   and fills the five colour fields below in one go.
 * This field stores nothing itself; it edits the preset and colour fields of the document.
 */
export function ColorsCsvInput(props: StringInputProps) {
  const { readOnly } = props;
  const rawId = useFormValue(['_id']) as string | undefined;
  const id = (rawId ?? 'brandKit').replace(/^drafts\./, '');
  const { patch } = useDocumentOperation(id, 'brandKit');

  const preset = (useFormValue(['preset']) as string | undefined) ?? DEFAULT_PRESET_ID;
  const primaryColor = useFormValue(['primaryColor']) as string | undefined;
  const backgroundColor = useFormValue(['backgroundColor']) as string | undefined;
  const accentColor = useFormValue(['accentColor']) as string | undefined;
  const buttonColor = useFormValue(['buttonColor']) as string | undefined;
  const whatsappColor = useFormValue(['whatsappColor']) as string | undefined;

  const hasCustom = Boolean(primaryColor || backgroundColor || accentColor || buttonColor || whatsappColor);

  const currentCsv = useMemo(() => {
    const kit: BrandKitInput = { preset, primaryColor, backgroundColor, accentColor, buttonColor, whatsappColor };
    const t = resolveTheme(kit);
    return colorsToCsv({
      primaryColor: rgbToHex(t.primary[900]),
      backgroundColor: rgbToHex(t.background),
      accentColor: rgbToHex(t.accent[500]),
      buttonColor: rgbToHex(t.button[600]),
      whatsappColor: rgbToHex(t.whatsapp),
    });
  }, [preset, primaryColor, backgroundColor, accentColor, buttonColor, whatsappColor]);

  const [pasted, setPasted] = useState('');
  const [message, setMessage] = useState<{ tone: 'positive' | 'critical'; text: string } | null>(null);

  const colourKeys = CSV_FIELDS.map((f) => f.key);

  const applyPreset = (presetId: string) => {
    patch.execute([{ set: { preset: presetId } }, { unset: colourKeys }]);
    const title = PRESETS.find((p) => p.id === presetId)?.title ?? presetId;
    setMessage({ tone: 'positive', text: `Using preset "${title}". Click Publish to update the website.` });
  };

  const applyPasted = () => {
    const result = parseColorsCsv(pasted);
    if (!result.ok) {
      setMessage({ tone: 'critical', text: result.error });
      return;
    }
    patch.execute([{ set: result.colors }]);
    setMessage({ tone: 'positive', text: 'Colours applied. Check the Live preview, then click Publish.' });
  };

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setMessage({ tone: 'positive', text: 'Copied.' });
    } catch {
      setMessage({ tone: 'critical', text: 'Could not copy. Select the text and copy it by hand.' });
    }
  };

  const mono: React.CSSProperties = { fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace' };

  return (
    <Stack space={4}>
      <Text size={1} muted>
        Order: <code style={mono}>{CSV_HEADER}</code>
      </Text>

      {/* Current colours */}
      <Card padding={3} radius={2} tone="primary" border>
        <Stack space={3}>
          <Flex align="center" gap={2}>
            <Text size={1} weight="semibold">
              Your colours now
            </Text>
            <Badge tone={hasCustom ? 'caution' : 'positive'}>{hasCustom ? 'Custom' : 'Preset'}</Badge>
          </Flex>
          <Flex gap={2} align="center">
            <Box flex={1}>
              <TextInput readOnly value={currentCsv} style={mono} aria-label="Current colours as CSV" />
            </Box>
            <Button mode="ghost" text="Copy" onClick={() => copy(currentCsv)} />
          </Flex>
        </Stack>
      </Card>

      {/* Presets */}
      <Stack space={2}>
        <Text size={1} weight="semibold">
          Presets
        </Text>
        {PRESETS.map((p) => {
          const csv = presetToCsv(p);
          const active = p.id === preset && !hasCustom;
          return (
            <Card key={p.id} padding={3} radius={2} border tone={active ? 'positive' : 'default'}>
              <Stack space={2}>
                <Flex align="center" gap={2}>
                  <Flex gap={1}>
                    {csv.split(', ').map((hex, i) => (
                      <span
                        key={i}
                        title={`${CSV_FIELDS[i].label}: ${hex}`}
                        style={{ width: 14, height: 14, borderRadius: 3, background: hex, border: '1px solid rgba(0,0,0,0.2)' }}
                      />
                    ))}
                  </Flex>
                  <Text size={1} weight="medium">
                    {p.title}
                  </Text>
                  {active && <Badge tone="positive">In use</Badge>}
                </Flex>
                <Flex gap={2} align="center" wrap="wrap">
                  <Box flex={1} style={{ minWidth: 260 }}>
                    <TextInput readOnly value={csv} style={mono} aria-label={`${p.title} colours as CSV`} />
                  </Box>
                  <Button mode="ghost" text="Copy" onClick={() => copy(csv)} />
                  <Button
                    tone="primary"
                    mode={active ? 'ghost' : 'default'}
                    text="Use this preset"
                    disabled={readOnly || active}
                    onClick={() => applyPreset(p.id)}
                  />
                </Flex>
              </Stack>
            </Card>
          );
        })}
      </Stack>

      {/* Paste custom */}
      <Stack space={2}>
        <Text size={1} weight="semibold">
          Or paste your own colours
        </Text>
        <TextArea
          rows={2}
          value={pasted}
          readOnly={readOnly}
          placeholder="#01411C, #F8FAF7, #C8963E, #B3261E, #1FAF5A"
          style={mono}
          aria-label="Paste 5 hex colour codes"
          onChange={(event) => {
            setPasted(event.currentTarget.value);
            setMessage(null);
          }}
        />
        <Flex gap={2}>
          <Button tone="primary" text="Apply pasted colours" disabled={readOnly || !pasted.trim()} onClick={applyPasted} />
          {hasCustom && (
            <Button mode="ghost" text="Clear custom colours" disabled={readOnly} onClick={() => applyPreset(preset)} />
          )}
        </Flex>
      </Stack>

      {message && (
        <Card padding={3} radius={2} tone={message.tone}>
          <Text size={1}>{message.text}</Text>
        </Card>
      )}
    </Stack>
  );
}
