import { expect, test } from "bun:test"
import { parseCableString, stringifyCableDefinition } from "../lib"

test("useShorthand preserves adaptercable syntax for symmetric mains connectors without single-name presets", () => {
  for (const end of ["nema_5_15p", "iec_c13"] as const) {
    const cableText = `adaptercable_a(${end})_b(${end})`
    const cable = parseCableString(cableText)
    const shorthand = stringifyCableDefinition(cable, { useShorthand: true })
    expect(shorthand).toBe(cableText)
    expect(parseCableString(shorthand)).toEqual(cable)
  }

  const usbAdapter = parseCableString("adaptercable_a(usb_c)_b(usb_c)")
  expect(stringifyCableDefinition(usbAdapter, { useShorthand: true })).toBe(
    "usb_c",
  )

  const mainsAdapter = parseCableString("adaptercable_a(nema_5_15p)_b(iec_c13)")
  expect(stringifyCableDefinition(mainsAdapter, { useShorthand: true })).toBe(
    "us_mains",
  )
})
