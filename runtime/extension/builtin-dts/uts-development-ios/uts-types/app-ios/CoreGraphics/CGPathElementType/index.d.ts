/**
 * The type of element found in a path.
 */
export enum CGPathElementType{
    moveToPoint,
    addLineToPoint,
    addQuadCurveToPoint,
    addCurveToPoint,
    closeSubpath,
}