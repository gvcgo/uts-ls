import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as SwiftUI from 'SwiftUI';

export interface ShapeStyle{
    /**
     * @paramLabel _
     * @paramLabel sourceRect
     * @paramLabel scale
     */
    /**
     * @paramLabel _
     */
    in<ShapeStyle>(param1: CoreFoundation.CGRect): some;
    /**
     * @paramLabel _
     */
    opacity<ShapeStyle>(param1: Swift.Double): some;
    /**
     * @paramLabel _
     */
    /**
     * @paramLabel _
     */
    blendMode<ShapeStyle>(param1: SwiftUI.BlendMode): some;
    /**
     * @paramLabel _
     */
    /**
     * @paramLabel _
     */
    shadow<ShapeStyle>(param1: SwiftUI.ShadowStyle): some;
    /**
     * @paramLabel _
     */
    /**
     * @paramLabel _
     * @paramLabel startPoint
     * @paramLabel endPoint
     */
    /**
     * @paramLabel colors
     * @paramLabel startPoint
     * @paramLabel endPoint
     */
    /**
     * @paramLabel stops
     * @paramLabel startPoint
     * @paramLabel endPoint
     */
    /**
     * @paramLabel _
     * @paramLabel center
     * @paramLabel startRadius
     * @paramLabel endRadius
     */
    /**
     * @paramLabel colors
     * @paramLabel center
     * @paramLabel startRadius
     * @paramLabel endRadius
     */
    /**
     * @paramLabel stops
     * @paramLabel center
     * @paramLabel startRadius
     * @paramLabel endRadius
     */
    /**
     * @paramLabel _
     * @paramLabel center
     * @paramLabel startRadiusFraction
     * @paramLabel endRadiusFraction
     */
    /**
     * @paramLabel colors
     * @paramLabel center
     * @paramLabel startRadiusFraction
     * @paramLabel endRadiusFraction
     */
    /**
     * @paramLabel stops
     * @paramLabel center
     * @paramLabel startRadiusFraction
     * @paramLabel endRadiusFraction
     */
    /**
     * @paramLabel _
     * @paramLabel center
     * @paramLabel startAngle
     * @paramLabel endAngle
     */
    /**
     * @paramLabel colors
     * @paramLabel center
     * @paramLabel startAngle
     * @paramLabel endAngle
     */
    /**
     * @paramLabel stops
     * @paramLabel center
     * @paramLabel startAngle
     * @paramLabel endAngle
     */
    /**
     * @paramLabel _
     * @paramLabel center
     * @paramLabel angle
     */
    /**
     * @paramLabel colors
     * @paramLabel center
     * @paramLabel angle
     */
    /**
     * @paramLabel stops
     * @paramLabel center
     * @paramLabel angle
     */
    body: SwiftUI._ShapeView<SwiftUI.Rectangle, ShapeStyle>
    /**
     * @paramLabel _
     * @paramLabel startPoint
     * @paramLabel endPoint
     */
    /**
     * @paramLabel _
     * @paramLabel center
     * @paramLabel startRadius
     * @paramLabel endRadius
     */
    /**
     * @paramLabel _
     * @paramLabel center
     * @paramLabel startRadiusFraction
     * @paramLabel endRadiusFraction
     */
    /**
     * @paramLabel _
     * @paramLabel center
     * @paramLabel startAngle
     * @paramLabel endAngle
     */
    /**
     * @paramLabel _
     * @paramLabel center
     * @paramLabel angle
     */
}

export namespace ShapeStyle{
    export function image<ShapeStyle = SwiftUI.ImagePaint>(param1: SwiftUI.Image, sourceRect: CoreFoundation.CGRect, scale: CoreGraphics.CGFloat): SwiftUI.ImagePaint;
    export function opacity<ShapeStyle = SwiftUI.AnyShapeStyle>(param1: Swift.Double): some;
    export var primary: SwiftUI.HierarchicalShapeStyle
    export var secondary: SwiftUI.HierarchicalShapeStyle
    export var tertiary: SwiftUI.HierarchicalShapeStyle
    export var quaternary: SwiftUI.HierarchicalShapeStyle
    export var red: SwiftUI.Color
    export var orange: SwiftUI.Color
    export var yellow: SwiftUI.Color
    export var green: SwiftUI.Color
    export var mint: SwiftUI.Color
    export var teal: SwiftUI.Color
    export var cyan: SwiftUI.Color
    export var blue: SwiftUI.Color
    export var indigo: SwiftUI.Color
    export var purple: SwiftUI.Color
    export var pink: SwiftUI.Color
    export var brown: SwiftUI.Color
    export var white: SwiftUI.Color
    export var gray: SwiftUI.Color
    export var black: SwiftUI.Color
    export var clear: SwiftUI.Color
    export function blendMode<ShapeStyle = SwiftUI.AnyShapeStyle>(param1: SwiftUI.BlendMode): some;
    export function shadow<ShapeStyle = SwiftUI.AnyShapeStyle>(param1: SwiftUI.ShadowStyle): some;
    export function linearGradient<ShapeStyle = SwiftUI.LinearGradient>(param1: SwiftUI.Gradient, startPoint: SwiftUI.UnitPoint, endPoint: SwiftUI.UnitPoint): SwiftUI.LinearGradient;
    export function linearGradient<ShapeStyle = SwiftUI.LinearGradient>(colors: SwiftUI.Color[], startPoint: SwiftUI.UnitPoint, endPoint: SwiftUI.UnitPoint): SwiftUI.LinearGradient;
    export function linearGradient<ShapeStyle = SwiftUI.LinearGradient>(stops: SwiftUI.Gradient.Stop[], startPoint: SwiftUI.UnitPoint, endPoint: SwiftUI.UnitPoint): SwiftUI.LinearGradient;
    export function radialGradient<ShapeStyle = SwiftUI.RadialGradient>(param1: SwiftUI.Gradient, center: SwiftUI.UnitPoint, startRadius: CoreGraphics.CGFloat, endRadius: CoreGraphics.CGFloat): SwiftUI.RadialGradient;
    export function radialGradient<ShapeStyle = SwiftUI.RadialGradient>(colors: SwiftUI.Color[], center: SwiftUI.UnitPoint, startRadius: CoreGraphics.CGFloat, endRadius: CoreGraphics.CGFloat): SwiftUI.RadialGradient;
    export function radialGradient<ShapeStyle = SwiftUI.RadialGradient>(stops: SwiftUI.Gradient.Stop[], center: SwiftUI.UnitPoint, startRadius: CoreGraphics.CGFloat, endRadius: CoreGraphics.CGFloat): SwiftUI.RadialGradient;
    export function ellipticalGradient<ShapeStyle = SwiftUI.EllipticalGradient>(param1: SwiftUI.Gradient, center: SwiftUI.UnitPoint, startRadiusFraction: CoreGraphics.CGFloat, endRadiusFraction: CoreGraphics.CGFloat): SwiftUI.EllipticalGradient;
    export function ellipticalGradient<ShapeStyle = SwiftUI.EllipticalGradient>(colors: SwiftUI.Color[], center: SwiftUI.UnitPoint, startRadiusFraction: CoreGraphics.CGFloat, endRadiusFraction: CoreGraphics.CGFloat): SwiftUI.EllipticalGradient;
    export function ellipticalGradient<ShapeStyle = SwiftUI.EllipticalGradient>(stops: SwiftUI.Gradient.Stop[], center: SwiftUI.UnitPoint, startRadiusFraction: CoreGraphics.CGFloat, endRadiusFraction: CoreGraphics.CGFloat): SwiftUI.EllipticalGradient;
    export function angularGradient<ShapeStyle = SwiftUI.AngularGradient>(param1: SwiftUI.Gradient, center: SwiftUI.UnitPoint, startAngle: SwiftUI.Angle, endAngle: SwiftUI.Angle): SwiftUI.AngularGradient;
    export function angularGradient<ShapeStyle = SwiftUI.AngularGradient>(colors: SwiftUI.Color[], center: SwiftUI.UnitPoint, startAngle: SwiftUI.Angle, endAngle: SwiftUI.Angle): SwiftUI.AngularGradient;
    export function angularGradient<ShapeStyle = SwiftUI.AngularGradient>(stops: SwiftUI.Gradient.Stop[], center: SwiftUI.UnitPoint, startAngle: SwiftUI.Angle, endAngle: SwiftUI.Angle): SwiftUI.AngularGradient;
    export function conicGradient<ShapeStyle = SwiftUI.AngularGradient>(param1: SwiftUI.Gradient, center: SwiftUI.UnitPoint, angle: SwiftUI.Angle): SwiftUI.AngularGradient;
    export function conicGradient<ShapeStyle = SwiftUI.AngularGradient>(colors: SwiftUI.Color[], center: SwiftUI.UnitPoint, angle: SwiftUI.Angle): SwiftUI.AngularGradient;
    export function conicGradient<ShapeStyle = SwiftUI.AngularGradient>(stops: SwiftUI.Gradient.Stop[], center: SwiftUI.UnitPoint, angle: SwiftUI.Angle): SwiftUI.AngularGradient;
    export var background: SwiftUI.BackgroundStyle
    export var selection: SwiftUI.SelectionShapeStyle
    export function linearGradient<ShapeStyle = SwiftUI.LinearGradient>(param1: SwiftUI.AnyGradient, startPoint: SwiftUI.UnitPoint, endPoint: SwiftUI.UnitPoint): some;
    export function radialGradient<ShapeStyle = SwiftUI.RadialGradient>(param1: SwiftUI.AnyGradient, center: SwiftUI.UnitPoint, startRadius: CoreGraphics.CGFloat, endRadius: CoreGraphics.CGFloat): some;
    export function ellipticalGradient<ShapeStyle = SwiftUI.EllipticalGradient>(param1: SwiftUI.AnyGradient, center: SwiftUI.UnitPoint, startRadiusFraction: CoreGraphics.CGFloat, endRadiusFraction: CoreGraphics.CGFloat): some;
    export function angularGradient<ShapeStyle = SwiftUI.AngularGradient>(param1: SwiftUI.AnyGradient, center: SwiftUI.UnitPoint, startAngle: SwiftUI.Angle, endAngle: SwiftUI.Angle): some;
    export function conicGradient<ShapeStyle = SwiftUI.AngularGradient>(param1: SwiftUI.AnyGradient, center: SwiftUI.UnitPoint, angle: SwiftUI.Angle): some;
    export var regularMaterial: SwiftUI.Material
    export var thickMaterial: SwiftUI.Material
    export var thinMaterial: SwiftUI.Material
    export var ultraThinMaterial: SwiftUI.Material
    export var ultraThickMaterial: SwiftUI.Material
    export var bar: SwiftUI.Material
    export var foreground: SwiftUI.ForegroundStyle
    export var tint: SwiftUI.TintShapeStyle
}