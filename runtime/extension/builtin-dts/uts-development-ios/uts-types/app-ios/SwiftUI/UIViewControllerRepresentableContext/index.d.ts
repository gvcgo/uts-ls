import * as SwiftUI from 'SwiftUI';
import * as Representable from 'Representable';

export class UIViewControllerRepresentableContext<Representable>{
    coordinator: Representable.Coordinator
    transaction: SwiftUI.Transaction
    environment: SwiftUI.EnvironmentValues
}