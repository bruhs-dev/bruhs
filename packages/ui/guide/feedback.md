# Sound and haptics

Show the result in words or in the control itself. Keep sound and haptics off until someone chooses them, with separate switches for each. Respect reduced motion and leave the result visible when an effect ends.

| Cue | When to use it | Sound | Haptics |
| --- | --- | --- | --- |
| `select` | A picker settles on a new value | Dry tick | One light tap |
| `confirm` | A change finishes saving | Two rising knocks | Two taps, stronger at the end |
| `undo` | An item returns | Falling pop | One firm tap |
| `error` | An action fails and needs a fix | Two low knocks | Two firm taps |
| `notify` | A requested update arrives | Soft chime | Two spaced taps |
| `celebrate` | Someone reaches a milestone | Three bright pops | Three quick taps |

Play one cue per outcome. Skip routine clicks, hover and background saves. Keep a failure message and its recovery step on screen. Use the platform's own haptics on native devices.

Import `@bruhs/theme/feedback` separately. The theme loads no audio by default. On the web, create or resume one audio context from a user gesture. Show the result first so it still works if the browser blocks audio or vibration.

```ts
import { playSound, vibrationPattern } from "@bruhs/theme/feedback";

function confirmSave(audio?: AudioContext, haptics = false) {
  if (audio?.state === "running") playSound(audio, "confirm");
  if (haptics) navigator.vibrate?.(vibrationPattern("confirm"));
}
```

Keep the source returned by `playSound` if you need to stop it. Call `source.stop()` when sound turns off and `navigator.vibrate?.(0)` when haptics turn off.
