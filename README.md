# Log Secret Redactor

Reads the single log file in `/input`, replaces API tokens, email
addresses and 16-digit card sequences with `[KEY]`, `[EMAIL]` and
`[CARD]` in that exact order, and writes the result to `/output` with
every other byte unchanged.

The patterns match only ASCII characters, so the program works on the
file as latin1 (one character per byte) and writes it back as latin1.
That preserves multi-byte UTF-8 text and CR LF line ends byte for byte
without paying for UTF-8 decoding and encoding, and JavaScript's `\b`
and `\d` semantics are identical on the byte-wise view: every byte of a
multi-byte character is a non-word character, exactly as the decoded
character is.

Run with Node.js 22: `node main.ts`
