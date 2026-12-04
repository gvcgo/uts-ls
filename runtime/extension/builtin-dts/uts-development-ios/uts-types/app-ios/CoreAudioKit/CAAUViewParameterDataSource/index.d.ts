import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreAudioKit from 'CoreAudioKit';
import * as Swift from 'Swift';

export interface CAAUViewParameterDataSource<CAAUViewParameterDataSource>{
    /**
     * @paramLabel for
     */
    name<CAAUViewParameterDataSource>(_for: Swift.UInt32): Swift.String;
    /**
     * @paramLabel for
     */
    shortName<CAAUViewParameterDataSource>(_for: Swift.UInt32): Swift.String;
    /**
     * @paramLabel for
     */
    unitLabel<CAAUViewParameterDataSource>(_for: Swift.UInt32): Swift.String;
    /**
     * @paramLabel for
     */
    value<CAAUViewParameterDataSource>(_for: Swift.UInt32): Swift.Float;
    /**
     * @paramLabel for
     */
    minValue<CAAUViewParameterDataSource>(_for: Swift.UInt32): Swift.Float;
    /**
     * @paramLabel for
     */
    maxValue<CAAUViewParameterDataSource>(_for: Swift.UInt32): Swift.Float;
    /**
     * @paramLabel for
     */
    widthType<CAAUViewParameterDataSource>(_for: Swift.UInt32): Swift.Int;
    /**
     * @paramLabel for
     */
    stringValues<CAAUViewParameterDataSource>(_for: Swift.UInt32): Swift.String[];
    /**
     * @paramLabel for
     */
    accessibilityValue<CAAUViewParameterDataSource>(_for: Swift.UInt32): Swift.String;
    /**
     * @paramLabel in
     */
    curve<CAAUViewParameterDataSource>(_in: CoreFoundation.CGRect): CoreGraphics.CGPath;
    /**
     * @paramLabel parameter
     * @paramLabel value
     */
    set<CAAUViewParameterDataSource>(parameter: Swift.UInt32, value: Swift.Float): void;
}