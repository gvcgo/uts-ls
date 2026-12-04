import * as CoreText from 'CoreText';

export class BslnFormatUnion{
    /**
     * @paramLabel fmt0Part
     */
    constructor(fmt0Part: CoreText.BslnFormat0Part);
    /**
     * @paramLabel fmt1Part
     */
    constructor(fmt1Part: CoreText.BslnFormat1Part);
    /**
     * @paramLabel fmt2Part
     */
    constructor(fmt2Part: CoreText.BslnFormat2Part);
    /**
     * @paramLabel fmt3Part
     */
    constructor(fmt3Part: CoreText.BslnFormat3Part);
    constructor();
}