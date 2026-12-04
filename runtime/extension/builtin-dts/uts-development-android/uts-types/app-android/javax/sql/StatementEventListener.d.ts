import EventListener from '../../java/util/EventListener';
import Class from '../../java/lang/Class';
import StatementEvent from '../../javax/sql/StatementEvent';
export default interface StatementEventListener extends EventListener {
    statementClosed(param0: StatementEvent): void;
    statementErrorOccurred(param0: StatementEvent): void;
}
