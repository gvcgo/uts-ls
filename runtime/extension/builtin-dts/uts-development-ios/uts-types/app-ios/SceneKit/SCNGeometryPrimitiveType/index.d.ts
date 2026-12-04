/**
 * The drawing primitive that connects vertices when rendering a geometry element, used by the 
 property to specify how SceneKit interprets the geometry element’s data.
 */
export enum SCNGeometryPrimitiveType{
    triangles,
    triangleStrip,
    line,
    point,
    polygon,
}