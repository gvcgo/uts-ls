import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class MortTable{
    constructor();
    /**
     * @paramLabel version
     * @paramLabel nChains
     * @paramLabel chains
     */
    constructor(version: Swift.Int32, nChains: Swift.UInt32, chains: (CoreText.MortChain));
}