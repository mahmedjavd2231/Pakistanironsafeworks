'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { set, unset, type StringInputProps } from 'sanity';
import { Box, Button, Flex, Stack, Text, TextInput } from '@sanity/ui';
import { isHex } from '@/lib/theme/color';

/**
 * Colour picker for the Designer page: a native colour wheel, a hex text box and
 * "Use preset colour" to go back to the colour of the chosen colour preset.
 * Stores a plain hex string such as "#01411C".
 */
export function ColorInput(props: StringInputProps) {
  const { value, onChange, elementProps, readOnly } = props;
  const [draft, setDraft] = useState(value ?? '');

  useEffect(() => setDraft(value ?? ''), [value]);

  const commit = useCallback(
    (next: string) => {
      const clean = next.trim();
      if (!clean) {
        onChange(unset());
        return;
      }
      if (isHex(clean)) {
        const hex = (clean.startsWith('#') ? clean : `#${clean}`).toUpperCase();
        onChange(set(hex));
      }
    },
    [onChange]
  );

  const valid = !draft || isHex(draft);

  return (
    <Stack space={2}>
      <Flex gap={2} align="center">
        <Box
          as="label"
          style={{
            position: 'relative',
            width: 44,
            height: 36,
            flex: 'none',
            borderRadius: 4,
            border: '1px solid rgba(0,0,0,0.2)',
            overflow: 'hidden',
            cursor: readOnly ? 'default' : 'pointer',
            background: value && isHex(value) ? value : 'repeating-conic-gradient(#ddd 0 25%, #fff 0 50%) 50% / 12px 12px',
          }}
          title="Pick a colour"
        >
          <input
            type="color"
            aria-label="Pick a colour"
            disabled={readOnly}
            value={value && isHex(value) && value.length === 7 ? value.toLowerCase() : '#000000'}
            onChange={(event) => commit(event.currentTarget.value)}
            style={{ position: 'absolute', inset: 0, opacity: 0, width: '100%', height: '100%', cursor: 'inherit' }}
          />
        </Box>
        <Box flex={1}>
          <TextInput
            {...elementProps}
            value={draft}
            placeholder="Preset colour (type e.g. #01411C)"
            readOnly={readOnly}
            customValidity={valid ? undefined : 'Use a colour code like #01411C'}
            onChange={(event) => setDraft(event.currentTarget.value)}
            onBlur={() => commit(draft)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') commit(draft);
            }}
          />
        </Box>
        {value && !readOnly && (
          <Button mode="ghost" text="Use preset colour" onClick={() => onChange(unset())} />
        )}
      </Flex>
      {!valid && (
        <Text size={1} style={{ color: '#B3261E' }}>
          Use a colour code like #01411C (6 letters/numbers after #).
        </Text>
      )}
    </Stack>
  );
}
