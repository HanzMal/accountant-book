export interface JournalItem {
    accountId: string;
    amount: number;
    type: 'DEBIT' | 'KREDIT';
}

export interface JournalEntryProps {
    id: string;
    date: Date;
    description: string;
    items: JournalItem[];
}

export class JournalEntry {
    constructor(public props: JournalEntryProps) {
        this.validateBalance();
    }

    private validateBalance() {
        const debits = this.props.items
            .filter(i => i.type === 'DEBIT')
            .reduce((sum, i) => sum + i.amount, 0);

        const credits = this.props.items
            .filter(i => i.type === 'KREDIT')
            .reduce((sum, i) => sum + i.amount, 0);

        if (debits !== credits) {
            throw new Error('Jurnal tidak balance');
        }
    }
}