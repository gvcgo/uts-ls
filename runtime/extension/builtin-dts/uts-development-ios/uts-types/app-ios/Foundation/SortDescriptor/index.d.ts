import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class SortDescriptor<Compared>{
    /**
     * The sort order that the sort descriptor uses to compare.
     */
    order: Foundation.SortOrder
    /**
     * Creates a sort descriptor by decoding from the decoder you specify.
     * @paramLabel _
     * @paramLabel order
     */
    constructor<Compared>(param1: Swift.KeyPath<Compared, Swift.Bool>, order: Foundation.SortOrder);
    /**
     * Creates a sort descriptor by decoding from the decoder you specify.
     * @paramLabel _
     * @paramLabel order
     */
    constructor<Compared>(param1: Swift.KeyPath<Compared>, order: Foundation.SortOrder);
    /**
     * Creates a sort descriptor by decoding from the decoder you specify.
     * @paramLabel _
     * @paramLabel order
     */
    constructor<Compared>(param1: Swift.KeyPath<Compared, Swift.Double>, order: Foundation.SortOrder);
    /**
     * Creates a sort descriptor by decoding from the decoder you specify.
     * @paramLabel _
     * @paramLabel order
     */
    constructor<Compared>(param1: Swift.KeyPath<Compared>, order: Foundation.SortOrder);
    /**
     * Creates a sort descriptor by decoding from the decoder you specify.
     * @paramLabel _
     * @paramLabel order
     */
    constructor<Compared>(param1: Swift.KeyPath<Compared, Swift.Float>, order: Foundation.SortOrder);
    /**
     * Creates a sort descriptor by decoding from the decoder you specify.
     * @paramLabel _
     * @paramLabel order
     */
    constructor<Compared>(param1: Swift.KeyPath<Compared>, order: Foundation.SortOrder);
    /**
     * Creates a sort descriptor by decoding from the decoder you specify.
     * @paramLabel _
     * @paramLabel order
     */
    constructor<Compared>(param1: Swift.KeyPath<Compared, Swift.Int8>, order: Foundation.SortOrder);
    /**
     * Creates a sort descriptor by decoding from the decoder you specify.
     * @paramLabel _
     * @paramLabel order
     */
    constructor<Compared>(param1: Swift.KeyPath<Compared>, order: Foundation.SortOrder);
    /**
     * Creates a sort descriptor by decoding from the decoder you specify.
     * @paramLabel _
     * @paramLabel order
     */
    constructor<Compared>(param1: Swift.KeyPath<Compared, Swift.Int16>, order: Foundation.SortOrder);
    /**
     * Creates a sort descriptor by decoding from the decoder you specify.
     * @paramLabel _
     * @paramLabel order
     */
    constructor<Compared>(param1: Swift.KeyPath<Compared>, order: Foundation.SortOrder);
    /**
     * Creates a sort descriptor by decoding from the decoder you specify.
     * @paramLabel _
     * @paramLabel order
     */
    constructor<Compared>(param1: Swift.KeyPath<Compared, Swift.Int32>, order: Foundation.SortOrder);
    /**
     * Creates a sort descriptor by decoding from the decoder you specify.
     * @paramLabel _
     * @paramLabel order
     */
    constructor<Compared>(param1: Swift.KeyPath<Compared>, order: Foundation.SortOrder);
    /**
     * Creates a sort descriptor by decoding from the decoder you specify.
     * @paramLabel _
     * @paramLabel order
     */
    constructor<Compared>(param1: Swift.KeyPath<Compared, Swift.Int64>, order: Foundation.SortOrder);
    /**
     * Creates a sort descriptor by decoding from the decoder you specify.
     * @paramLabel _
     * @paramLabel order
     */
    constructor<Compared>(param1: Swift.KeyPath<Compared>, order: Foundation.SortOrder);
    /**
     * Creates a sort descriptor by decoding from the decoder you specify.
     * @paramLabel _
     * @paramLabel order
     */
    constructor<Compared>(param1: Swift.KeyPath<Compared, Swift.Int>, order: Foundation.SortOrder);
    /**
     * Creates a sort descriptor by decoding from the decoder you specify.
     * @paramLabel _
     * @paramLabel order
     */
    constructor<Compared>(param1: Swift.KeyPath<Compared>, order: Foundation.SortOrder);
    /**
     * Creates a sort descriptor by decoding from the decoder you specify.
     * @paramLabel _
     * @paramLabel order
     */
    constructor<Compared>(param1: Swift.KeyPath<Compared, Swift.UInt8>, order: Foundation.SortOrder);
    /**
     * Creates a sort descriptor by decoding from the decoder you specify.
     * @paramLabel _
     * @paramLabel order
     */
    constructor<Compared>(param1: Swift.KeyPath<Compared>, order: Foundation.SortOrder);
    /**
     * Creates a sort descriptor by decoding from the decoder you specify.
     * @paramLabel _
     * @paramLabel order
     */
    constructor<Compared>(param1: Swift.KeyPath<Compared, Swift.UInt16>, order: Foundation.SortOrder);
    /**
     * Creates a sort descriptor by decoding from the decoder you specify.
     * @paramLabel _
     * @paramLabel order
     */
    constructor<Compared>(param1: Swift.KeyPath<Compared>, order: Foundation.SortOrder);
    /**
     * Creates a sort descriptor by decoding from the decoder you specify.
     * @paramLabel _
     * @paramLabel order
     */
    constructor<Compared>(param1: Swift.KeyPath<Compared, Swift.UInt32>, order: Foundation.SortOrder);
    /**
     * Creates a sort descriptor by decoding from the decoder you specify.
     * @paramLabel _
     * @paramLabel order
     */
    constructor<Compared>(param1: Swift.KeyPath<Compared>, order: Foundation.SortOrder);
    /**
     * Creates a sort descriptor by decoding from the decoder you specify.
     * @paramLabel _
     * @paramLabel order
     */
    constructor<Compared>(param1: Swift.KeyPath<Compared, Swift.UInt64>, order: Foundation.SortOrder);
    /**
     * Creates a sort descriptor by decoding from the decoder you specify.
     * @paramLabel _
     * @paramLabel order
     */
    constructor<Compared>(param1: Swift.KeyPath<Compared>, order: Foundation.SortOrder);
    /**
     * Creates a sort descriptor by decoding from the decoder you specify.
     * @paramLabel _
     * @paramLabel order
     */
    constructor<Compared>(param1: Swift.KeyPath<Compared, Swift.UInt>, order: Foundation.SortOrder);
    /**
     * Creates a sort descriptor by decoding from the decoder you specify.
     * @paramLabel _
     * @paramLabel order
     */
    constructor<Compared>(param1: Swift.KeyPath<Compared>, order: Foundation.SortOrder);
    /**
     * Creates a sort descriptor by decoding from the decoder you specify.
     * @paramLabel _
     * @paramLabel order
     */
    constructor<Compared>(param1: Swift.KeyPath<Compared, Foundation.Date>, order: Foundation.SortOrder);
    /**
     * Creates a sort descriptor by decoding from the decoder you specify.
     * @paramLabel _
     * @paramLabel order
     */
    constructor<Compared>(param1: Swift.KeyPath<Compared>, order: Foundation.SortOrder);
    /**
     * Creates a sort descriptor by decoding from the decoder you specify.
     * @paramLabel _
     * @paramLabel order
     */
    constructor<Compared>(param1: Swift.KeyPath<Compared, Foundation.UUID>, order: Foundation.SortOrder);
    /**
     * Creates a sort descriptor by decoding from the decoder you specify.
     * @paramLabel _
     * @paramLabel order
     */
    constructor<Compared>(param1: Swift.KeyPath<Compared>, order: Foundation.SortOrder);
    /**
     * Creates a sort descriptor by decoding from the decoder you specify.
     * @paramLabel _
     * @paramLabel comparator
     */
    constructor<Compared>(param1: Swift.KeyPath<Compared, Swift.String>, comparator: Swift.String.StandardComparator);
    /**
     * Creates a sort descriptor by decoding from the decoder you specify.
     * @paramLabel _
     * @paramLabel comparator
     */
    constructor<Compared>(param1: Swift.KeyPath<Compared>, comparator: Swift.String.StandardComparator);
    /**
     * Creates a sort descriptor by decoding from the decoder you specify.
     * @paramLabel _
     * @paramLabel comparator
     * @paramLabel order
     */
    constructor<Compared>(param1: Swift.KeyPath<Compared, Swift.String>, comparator: Swift.String.StandardComparator, order: Foundation.SortOrder);
    /**
     * Creates a sort descriptor by decoding from the decoder you specify.
     * @paramLabel _
     * @paramLabel comparator
     * @paramLabel order
     */
    constructor<Compared>(param1: Swift.KeyPath<Compared>, comparator: Swift.String.StandardComparator, order: Foundation.SortOrder);
    /**
     * Creates a sort descriptor by decoding from the decoder you specify.
     * @paramLabel _
     * @paramLabel comparing
     */
    constructor<Compared>(param1: Foundation.NSSortDescriptor, comparing: Compared);
    /**
     * Provides the relative ordering of two elements.
     * @paramLabel _
     * @paramLabel _
     */
    compare<Compared>(param1: Compared, param2: Compared): Foundation.ComparisonResult;
    /**
     * Hashes the essential components of the comparator by feeding them into the specified hash function.
     * @paramLabel into
     */
    hash<Compared>(into: Swift.Hasher): void;
    /**
     * Encodes the sort descriptor into the encoder you specify.
     * @paramLabel to
     */
    encode<Compared>(to: Swift.Encoder): void;
    /**
     * The hashed value of the comparator.
     */
    hashValue: Swift.Int
    /**
     * Creates a sort descriptor by decoding from the decoder you specify.
     * @paramLabel from
     */
    constructor<Compared>(from: Swift.Decoder);
}