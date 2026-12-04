import * as Combine from 'Combine';
import * as Swift from 'Swift';
import * as CoreTransferable from 'CoreTransferable';

export class TransferRepresentationBuilder<Item>{
    /**
     * @paramLabel _
     */
    static buildExpression<Item, Encoder, Decoder>(param1: CoreTransferable.CodableRepresentation<Item, Encoder, Decoder>): CoreTransferable.CodableRepresentation<Item, Encoder, Decoder>;
    /**
     * @paramLabel _
     */
    static buildExpression<Item = R.Item, R>(param1: R): R;
    /**
     * @paramLabel _
     */
    static buildBlock<Item = Content.Item, Content>(param1: Content): Content;
    /**
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<Item = C1.Item, C1, C2>(param1: C1, param2: C2): CoreTransferable.TupleTransferRepresentation<Item>;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<Item = C1.Item, C1, C2, C3>(param1: C1, param2: C2, param3: C3): CoreTransferable.TupleTransferRepresentation<Item>;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<Item = C1.Item, C1, C2, C3, C4>(param1: C1, param2: C2, param3: C3, param4: C4): CoreTransferable.TupleTransferRepresentation<Item>;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<Item = C1.Item, C1, C2, C3, C4, C5>(param1: C1, param2: C2, param3: C3, param4: C4, param5: C5): CoreTransferable.TupleTransferRepresentation<Item>;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<Item = C1.Item, C1, C2, C3, C4, C5, C6>(param1: C1, param2: C2, param3: C3, param4: C4, param5: C5, param6: C6): CoreTransferable.TupleTransferRepresentation<Item>;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<Item = C1.Item, C1, C2, C3, C4, C5, C6, C7>(param1: C1, param2: C2, param3: C3, param4: C4, param5: C5, param6: C6, param7: C7): CoreTransferable.TupleTransferRepresentation<Item>;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<Item = C1.Item, C1, C2, C3, C4, C5, C6, C7, C8>(param1: C1, param2: C2, param3: C3, param4: C4, param5: C5, param6: C6, param7: C7, param8: C8): CoreTransferable.TupleTransferRepresentation<Item>;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<Item = C1.Item, C1, C2, C3, C4, C5, C6, C7, C8, C9>(param1: C1, param2: C2, param3: C3, param4: C4, param5: C5, param6: C6, param7: C7, param8: C8, param9: C9): CoreTransferable.TupleTransferRepresentation<Item>;
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    static buildBlock<Item = C1.Item, C1, C2, C3, C4, C5, C6, C7, C8, C9, C10>(param1: C1, param2: C2, param3: C3, param4: C4, param5: C5, param6: C6, param7: C7, param8: C8, param9: C9, param10: C10): CoreTransferable.TupleTransferRepresentation<Item>;
}