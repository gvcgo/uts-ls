import * as Swift from 'Swift';
import * as Self from 'Self';
import * as TabularData from 'TabularData';

export interface OptionalColumnProtocol<OptionalColumnProtocol> extends ColumnProtocol, BidirectionalCollection, Collection, Sequence{
    /**
     * Generates a filled column by replacing missing elements with a value.
     * @paramLabel with
     */
    filled<OptionalColumnProtocol>(_with: Self.WrappedElement): TabularData.FilledColumn<OptionalColumnProtocol>;
    /**
     * Generates a string description of the optional column type.
     * @paramLabel options
     */
    description<OptionalColumnProtocol>(options: TabularData.FormattingOptions): Swift.String;
}

export namespace OptionalColumnProtocol{
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
}