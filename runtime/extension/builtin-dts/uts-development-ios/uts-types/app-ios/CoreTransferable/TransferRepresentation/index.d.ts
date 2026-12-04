import * as Swift from 'Swift';
import * as CoreTransferable from 'CoreTransferable';
import * as Self from 'Self';

export interface TransferRepresentation<TransferRepresentation, Self.Body, Self.Item> extends Sendable{
    body: Self.Body
    /**
     * @paramLabel _
     */
    visibility<TransferRepresentation>(param1: CoreTransferable.TransferRepresentationVisibility): some;
    /**
     * @paramLabel _
     */
    exportingCondition<TransferRepresentation>(param1: (param0: (Self.Item))=> Swift.Bool): CoreTransferable._ConditionalTransferRepresentation<TransferRepresentation>;
    /**
     * @paramLabel _
     */
    suggestedFileName<TransferRepresentation>(param1: Swift.String): some;
}