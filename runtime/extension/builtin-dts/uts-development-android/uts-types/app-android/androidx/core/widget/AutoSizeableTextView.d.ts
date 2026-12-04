import Class from '../../../java/lang/Class';
export default interface AutoSizeableTextView {
    static PLATFORM_SUPPORTS_AUTOSIZE: boolean;
    getAutoSizeStepGranularity(): number;
    getAutoSizeMaxTextSize(): number;
    setAutoSizeTextTypeUniformWithPresetSizes(param0: number[], param1: number): void;
    getAutoSizeMinTextSize(): number;
    setAutoSizeTextTypeUniformWithConfiguration(param0: number, param1: number, param2: number, param3: number): void;
    getAutoSizeTextAvailableSizes(): number[];
    setAutoSizeTextTypeWithDefaults(param0: number): void;
    getAutoSizeTextType(): number;
}
