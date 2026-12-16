# Log Secret Redactor

[![make.fun · u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![rank](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/zqzqzq68/log-secret-redactor-fast/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![reward](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/zqzqzq68/log-secret-redactor-fast/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)

Entry for the [make.fun bounty](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f).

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
