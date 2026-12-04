import * as SwiftUI from 'SwiftUI';
import * as Swift from 'Swift';

export interface DropDelegate{
    /**
     * @paramLabel info
     */
    validateDrop<DropDelegate>(info: SwiftUI.DropInfo): Swift.Bool;
    /**
     * @paramLabel info
     */
    performDrop<DropDelegate>(info: SwiftUI.DropInfo): Swift.Bool;
    /**
     * @paramLabel info
     */
    dropEntered<DropDelegate>(info: SwiftUI.DropInfo): void;
    /**
     * @paramLabel info
     */
    dropUpdated<DropDelegate>(info: SwiftUI.DropInfo): SwiftUI.DropProposal;
    /**
     * @paramLabel info
     */
    dropExited<DropDelegate>(info: SwiftUI.DropInfo): void;
    /**
     * @paramLabel info
     */
    validateDrop<DropDelegate>(info: SwiftUI.DropInfo): Swift.Bool;
    /**
     * @paramLabel info
     */
    dropEntered<DropDelegate>(info: SwiftUI.DropInfo): void;
    /**
     * @paramLabel info
     */
    dropUpdated<DropDelegate>(info: SwiftUI.DropInfo): SwiftUI.DropProposal;
    /**
     * @paramLabel info
     */
    dropExited<DropDelegate>(info: SwiftUI.DropInfo): void;
}