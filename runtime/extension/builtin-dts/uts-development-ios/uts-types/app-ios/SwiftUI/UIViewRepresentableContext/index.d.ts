import * as SwiftUI from 'SwiftUI';
import * as Representable from 'Representable';

export class UIViewRepresentableContext<Representable>{
    coordinator: Representable.Coordinator
    transaction: SwiftUI.Transaction
    environment: SwiftUI.EnvironmentValues
}