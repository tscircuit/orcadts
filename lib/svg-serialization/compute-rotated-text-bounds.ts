import type {
  OrcadSchematicPreviewBounds,
  OrcadSchematicPreviewPoint,
} from "../preview/preview-types"

export interface ComputeRotatedTextBoundsInput {
  readonly anchor?: "middle" | "start" | undefined
  readonly fontSize: number
  readonly position: OrcadSchematicPreviewPoint
  readonly rotationQuarterTurns?: number | undefined
  readonly text: string
}

export function computeRotatedTextBounds(
  input: ComputeRotatedTextBoundsInput,
): OrcadSchematicPreviewBounds {
  const anchor = input.anchor ?? "start"
  const quarterTurns = (((input.rotationQuarterTurns ?? 0) % 4) + 4) % 4
  let codePointCount = 0
  for (const _codePoint of input.text) codePointCount += 1
  const width = Math.max(
    input.fontSize * 0.5,
    codePointCount * input.fontSize * 0.65,
  )
  const minDx = anchor === "middle" ? -width / 2 : 0
  const maxDx = anchor === "middle" ? width / 2 : width
  const minDy = -input.fontSize
  const maxDy = input.fontSize * 0.3

  switch (quarterTurns) {
    case 1:
      return {
        minX: input.position.x - maxDy,
        minY: input.position.y + minDx,
        maxX: input.position.x - minDy,
        maxY: input.position.y + maxDx,
      }
    case 2:
      return {
        minX: input.position.x - maxDx,
        minY: input.position.y - maxDy,
        maxX: input.position.x - minDx,
        maxY: input.position.y - minDy,
      }
    case 3:
      return {
        minX: input.position.x + minDy,
        minY: input.position.y - maxDx,
        maxX: input.position.x + maxDy,
        maxY: input.position.y - minDx,
      }
    default:
      return {
        minX: input.position.x + minDx,
        minY: input.position.y + minDy,
        maxX: input.position.x + maxDx,
        maxY: input.position.y + maxDy,
      }
  }
}
