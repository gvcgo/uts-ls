import * as CoreAudioKit from 'CoreAudioKit';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export interface AUCompressionParameterDataSource<AUCompressionParameterDataSource>{
    /**
     * @paramLabel parameter
     */
    color<AUCompressionParameterDataSource>(parameter: Swift.UInt32): UIKit.UIColor;
}