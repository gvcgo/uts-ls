import * as SwiftUI from 'SwiftUI';
import * as Swift from 'Swift';

/**
 * A type that collects multiple instances of a content type — like views,
 
scenes, or commands — into a single unit.
 */
export class Group<Content>{
    /**
     * The internal content of this 
.
     */
    body: Swift.Never
    /**
     * Creates an instance that generates Rotor content by combining, in order,
 
all the Rotor content specified in the passed-in result builder.
     * @paramLabel content
     */
    constructor<Content>(content: (param0: void)=> Content);
    /**
     * Creates an instance that generates Rotor content by combining, in order,
 
all the Rotor content specified in the passed-in result builder.
     * @paramLabel content
     */
    constructor<Content>(content: (param0: void)=> Content);
    /**
     * Creates an instance that generates Rotor content by combining, in order,
 
all the Rotor content specified in the passed-in result builder.
     * @paramLabel content
     */
    constructor<Content>(content: (param0: void)=> Content);
    /**
     * Creates an instance that generates Rotor content by combining, in order,
 
all the Rotor content specified in the passed-in result builder.
     * @paramLabel content
     */
    constructor<Content, R = Content.TableRowValue, C = Content.TableColumnSortComparator>(content: (param0: void)=> Content);
    /**
     * Creates an instance that generates Rotor content by combining, in order,
 
all the Rotor content specified in the passed-in result builder.
     * @paramLabel content
     */
    constructor<Content>(content: (param0: void)=> Content);
    /**
     * Creates an instance that generates Rotor content by combining, in order,
 
all the Rotor content specified in the passed-in result builder.
     * @paramLabel content
     */
    constructor<Content, R = Content.TableRowValue>(content: (param0: void)=> Content);
    /**
     * Creates an instance that generates Rotor content by combining, in order,
 
all the Rotor content specified in the passed-in result builder.
     * @paramLabel content
     */
    constructor<Content>(content: (param0: void)=> Content);
    /**
     * Creates an instance that generates Rotor content by combining, in order,
 
all the Rotor content specified in the passed-in result builder.
     * @paramLabel content
     */
    constructor<Content>(content: (param0: void)=> Content);
}