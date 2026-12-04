import * as Swift from 'Swift';

/**
 * A protocol that defines whether an asset supports fragment minding.
 */
export interface AVFragmentMinding<AVFragmentMinding>{
    /**
     * A Boolean value that indicates whether an asset that supports fragment minding is currently associated with a fragment minder.
     */
    isAssociatedWithFragmentMinder: Swift.Bool
}