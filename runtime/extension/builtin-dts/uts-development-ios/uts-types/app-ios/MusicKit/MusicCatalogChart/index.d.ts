import * as MusicKit from 'MusicKit';
import * as Swift from 'Swift';

/**
 * An object that contains popular items in the Apple Music catalog.
 */
export class MusicCatalogChart<MusicItemType>{
    /**
     * The stable identity of the entity associated with this instance.
     */
    id: Swift.String
    /**
     * The kind of catalog chart.
     */
    kind: MusicKit.MusicCatalogChartKind
    /**
     * The title for the catalog chart.
     */
    title: Swift.String
    /**
     * The items for the catalog chart.
     */
    items: MusicKit.MusicItemCollection<MusicItemType>
    /**
     * Hashes the essential components of this value by feeding them into the
 
given hasher.
     * @paramLabel into
     */
    hash<MusicItemType>(into: Swift.Hasher): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel from
     */
    constructor<MusicItemType>(from: Swift.Decoder);
    /**
     * Encodes this value into the given encoder.
     * @paramLabel to
     */
    encode<MusicItemType>(to: Swift.Encoder): void;
    /**
     * A textual representation of this instance.
     */
    description: Swift.String
    /**
     * A textual representation of this instance, suitable for debugging.
     */
    debugDescription: Swift.String
}