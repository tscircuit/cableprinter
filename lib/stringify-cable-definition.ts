import type { CableDefinition } from "./cable-definition"
import { stringifyConnector } from "./stringify-connector"

export { stringifyConnector } from "./stringify-connector"

/** Serialize mating interfaces. Custom cross sections remain object API
 * properties. useShorthand retains existing cable presets where applicable.
 */
export function stringifyCableDefinition(
  definition: CableDefinition,
  { useShorthand = false }: { useShorthand?: boolean } = {},
): string {
  const { connectorA: a, connectorB: b } = definition
  if (definition.standard !== "adaptercable" || useShorthand) {
    if (
      "diameter" in a &&
      "diameter" in b &&
      a.diameter === b.diameter &&
      a.pinCount === b.pinCount
    )
      return `bullet${a.pinCount === 1 ? "" : a.pinCount}_d${a.diameter}mm_a${a.kind === "bullet_male" ? "male" : "female"}_b${b.kind === "bullet_male" ? "male" : "female"}`
    if (
      (a.kind === "usb_c_plug" ||
        a.kind === "jst_sh_housing" ||
        a.kind === "jst_ph_housing") &&
      a.kind === b.kind &&
      (!("pinCount" in a) || !("pinCount" in b) || a.pinCount === b.pinCount)
    )
      return stringifyConnector(a)
    if (a.kind === "nema_5_15p" && b.kind === "iec_c13") return "us_mains"
  }
  return `adaptercable_a(${stringifyConnector(a)})_b(${stringifyConnector(b)})`
}
