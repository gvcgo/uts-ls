import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * Value options for audio unit parameters. 
 */
export class AudioUnitParameterOptions{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    /**
     * If an audio unit can generate parameter names dynamically, it should set this flag. 
     */
    static flag_CFNameRelease: AudioToolbox.AudioUnitParameterOptions
    static flag_OmitFromPresets: AudioToolbox.AudioUnitParameterOptions
    /**
     * If set, getting the 
 property fills out the 
 struct containing the recommended update rate and history duration.
     */
    static flag_PlotHistory: AudioToolbox.AudioUnitParameterOptions
    /**
     *  
     */
    static flag_MeterReadOnly: AudioToolbox.AudioUnitParameterOptions
    /**
     *  
     */
    static flag_DisplayMask: AudioToolbox.AudioUnitParameterOptions
    /**
     *  
     */
    static flag_DisplaySquareRoot: AudioToolbox.AudioUnitParameterOptions
    /**
     *  
     */
    static flag_DisplaySquared: AudioToolbox.AudioUnitParameterOptions
    /**
     *  
     */
    static flag_DisplayCubed: AudioToolbox.AudioUnitParameterOptions
    /**
     *  
     */
    static flag_DisplayCubeRoot: AudioToolbox.AudioUnitParameterOptions
    /**
     *  
     */
    static flag_DisplayExponential: AudioToolbox.AudioUnitParameterOptions
    /**
     *  
     */
    static flag_HasClump: AudioToolbox.AudioUnitParameterOptions
    /**
     *  
     */
    static flag_ValuesHaveStrings: AudioToolbox.AudioUnitParameterOptions
    /**
     *  
     */
    static flag_DisplayLogarithmic: AudioToolbox.AudioUnitParameterOptions
    /**
     *  
     */
    static flag_IsHighResolution: AudioToolbox.AudioUnitParameterOptions
    /**
     *  
     */
    static flag_NonRealTime: AudioToolbox.AudioUnitParameterOptions
    /**
     *  
     */
    static flag_CanRamp: AudioToolbox.AudioUnitParameterOptions
    /**
     *  
     */
    static flag_ExpertMode: AudioToolbox.AudioUnitParameterOptions
    /**
     *  
     */
    static flag_HasCFNameString: AudioToolbox.AudioUnitParameterOptions
    /**
     *  
     */
    static flag_IsGlobalMeta: AudioToolbox.AudioUnitParameterOptions
    /**
     *  
     */
    static flag_IsElementMeta: AudioToolbox.AudioUnitParameterOptions
    /**
     *  
     */
    static flag_IsReadable: AudioToolbox.AudioUnitParameterOptions
    /**
     *  
     */
    static flag_IsWritable: AudioToolbox.AudioUnitParameterOptions
}