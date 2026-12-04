import * as Swift from 'Swift';

/**
 * The common properties of physical input elements.
 */
export interface GCPhysicalInputElement<GCPhysicalInputElement> extends NSObjectProtocol{
    /**
     * A system symbol for the element.
     */
    sfSymbolsName: Swift.String
    /**
     * The localized name for the element.
     */
    localizedName: Swift.String
    /**
     * The element’s aliases to use when accessing it with the subscript notation.
     */
    aliases: Swift.Set<Swift.String>
}