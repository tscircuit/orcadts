import { expect, test } from "bun:test"
import {
  OrcadSchematicPreviewComponent,
  OrcadSchematicPreviewPage,
  OrcadSchematicPreviewT0x10Record,
  serializeOrcadSchematicPreviewToSvg,
} from "../../lib"
import { computeRotatedTextBounds } from "../../lib/svg-serialization/compute-rotated-text-bounds"

test("computes exact rotated text bounds for 180-degree and vertical display properties", () => {
  const bounds180 = computeRotatedTextBounds({
    position: { x: 0, y: 8 },
    text: "ROTATED_180_LONG_SIGNAL_NAME",
    fontSize: 10,
    rotationQuarterTurns: 2,
  })
  expect(bounds180.minX).toBeCloseTo(-182, 6)
  expect(bounds180.maxX).toBeCloseTo(0, 6)
  expect(bounds180.minY).toBeCloseTo(5, 6)
  expect(bounds180.maxY).toBeCloseTo(18, 6)

  const bounds90 = computeRotatedTextBounds({
    position: { x: 10, y: 20 },
    text: "VERTICAL_LABEL",
    fontSize: 10,
    rotationQuarterTurns: 1,
  })
  expect(bounds90.maxX - bounds90.minX).toBeCloseTo(13, 6)
  expect(bounds90.maxY - bounds90.minY).toBeCloseTo(14 * 6.5, 6)

  const component = new OrcadSchematicPreviewComponent({
    sourceOrder: 0,
    packageName: "R.Normal",
    databaseId: 1,
    reference: "R1",
    position: { x: 0, y: 0 },
    opaqueBeforePackageName: [0],
    opaqueAfterDatabaseId: [0],
    opaqueAfterPosition: [0],
    opaqueAfterDisplayProperties: [0],
    opaqueAfterReference: [0],
    opaqueTrailingString: "",
    opaqueAfterTrailingString: [0],
    value: "10k",
    valueSource: "prefix_property",
    properties: [],
    displayProperties: [
      {
        propertyNameIndex: 1,
        propertyName: "Label",
        text: "ROTATED_180_LONG_SIGNAL_NAME",
        offset: { x: 0, y: 0 },
        fontIndex: 0,
        rotationQuarterTurns: 2,
        color: 48,
        opaqueAfterColor: [0, 0],
        opaqueTrailingByte: 0,
      },
    ],
    t0x10Records: [
      new OrcadSchematicPreviewT0x10Record({
        sourceOrder: 0,
        opaqueUint16: 0,
        position: { x: -20, y: 0 },
        opaqueUint32A: 0,
        opaqueUint32B: 0,
        properties: [],
        displayProperties: [],
      }),
      new OrcadSchematicPreviewT0x10Record({
        sourceOrder: 1,
        opaqueUint16: 0,
        position: { x: 20, y: 0 },
        opaqueUint32A: 0,
        opaqueUint32B: 0,
        properties: [],
        displayProperties: [],
      }),
    ],
  })

  const page = new OrcadSchematicPreviewPage({
    streamPath: "Views/SCHEMATIC1/Pages/PAGE1",
    viewName: "SCHEMATIC1",
    name: "PAGE1",
    pageSizeName: "A",
    byteLength: 0,
    parsedByteLength: 0,
    unparsedByteLength: 0,
    contentBounds: null,
    netNameTable: [],
    netAliases: [],
    wires: [],
    components: [component],
    globals: [],
    ports: [],
    offPageConnectors: [],
    connectionPoints: [],
    warnings: [],
  })

  const svg = serializeOrcadSchematicPreviewToSvg(page)
  const viewBoxMatch = svg.match(/viewBox="([^"]+)"/)
  expect(viewBoxMatch).not.toBeNull()
  const [minX = Number.POSITIVE_INFINITY] = (viewBoxMatch?.[1] ?? "")
    .split(/\s+/)
    .map(Number)
  expect(minX).toBeLessThanOrEqual(-182)
})
