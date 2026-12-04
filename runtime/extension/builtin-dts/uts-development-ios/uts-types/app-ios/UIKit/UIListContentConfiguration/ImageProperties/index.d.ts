import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';

export namespace UIListContentConfiguration{
    /**
     * Properties that affect the list content configuration’s image.
     */
    export class ImageProperties{
        /**
         * The symbol configuration to use.
         */
        preferredSymbolConfiguration: UIKit.UIImage.SymbolConfiguration
        /**
         * The tint color to apply to the image view. 
         */
        tintColor: UIKit.UIColor
        /**
         * The color transformer for resolving the tint color. 
         */
        tintColorTransformer: UIKit.UIConfigurationColorTransformer
        /**
         * Generates the resolved tint color for the specified tint color, using the tint color and color transformer. 
         * @paramLabel for
         */
        resolvedTintColor(_for: UIKit.UIColor): UIKit.UIColor;
        /**
         * The preferred corner radius, using a continuous corner curve, for the image.
         */
        cornerRadius: CoreGraphics.CGFloat
        /**
         * The maximum size for the image. 
         */
        maximumSize: CoreFoundation.CGSize
        /**
         * The layout size that the system reserves for the image, and then centers the image within.
         */
        reservedLayoutSize: CoreFoundation.CGSize
        /**
         * A Boolean value that determines whether the image inverts its colors when the user turns on the Invert Colors accessibility setting.
         */
        accessibilityIgnoresInvertColors: Swift.Bool
        /**
         * The system standard layout dimension for reserved layout size. 
         */
        static standardDimension: CoreGraphics.CGFloat
        /**
         * Hashes the essential components of the image properties structure by feeding them into the hasher.
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        /**
         * The hash value.
         */
        hashValue: Swift.Int
        /**
         * A textual representation of this instance.
         */
        description: Swift.String
        /**
         * A textual representation of this instance, suitable for debugging.
         */
        debugDescription: Swift.String
        /**
         * The custom mirror for this instance.
         */
        customMirror: Swift.Mirror
    }
}