# Windows microphone checklist

Cuebrim Community has no listening control yet. You can check Windows input now. Mark all in-app results as **pending** until [the microphone check](https://github.com/Sarbansah07/Cuebrim-Community/issues/6) ships.

## Check Windows first

1. Open **Settings > System > Sound > Input**. Select the microphone you want to test. Check its physical mute switch and input volume.
2. Watch the input level while quiet, then hum briefly. The level should rise and fall. If the meter is missing, open the selected device's properties and use **Test your microphone**. Share only the level you observed.
3. On Windows 11, open **Settings > Privacy & security > Microphone**. Check **Microphone access**, **Let apps access your microphone** and **Let desktop apps access your microphone**. On Windows 10, use **Settings > Privacy > Microphone** and check device, app and desktop app access.
4. If access is restricted by your organization, report that and leave the policy in place. Restore any settings you changed. A moving Windows meter alone cannot confirm desktop app access.

Use whichever device you have. Skip unavailable devices.

| Input | Check if the level stays flat |
| --- | --- |
| Built-in | Check the keyboard mute key and select the internal microphone array. |
| USB | Reconnect directly to a USB port and select the input again. |
| Bluetooth | Confirm the headset appears under Input as well as Output. Reconnect it and reselect the microphone. |

## Expected app behavior (pending)

Once the check is available, time each response from the action to the visible change.

| Scenario | Expected result |
| --- | --- |
| Quiet room | The level stays near baseline. Background noise may cause small movements. |
| Desktop access denied | The check indicates a permission problem and offers a retry after access is restored. |
| Selected device disconnected | The meter stops and the check reports the missing device. Reconnect, reselect and retry. |
| Successful input | The meter rises when you hum and falls when you stop. |

## Copy into your report

Use approximate levels and times. Omit recordings, transcripts, device identifiers and screenshots containing personal information.

```text
Windows version and build (winver)
Cuebrim version or commit
Input type (built-in / USB / Bluetooth)
Scenario and access settings
Windows level (quiet / humming)
App level or message (pending if unavailable)
Time to respond (seconds)
Recovery steps and result
```
