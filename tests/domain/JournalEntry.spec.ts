import { JournalEntry, JournalEntryProps } from '@domain/entities/JournalEntry';

describe('JournalEntry', () => {
    it('harus melempar error jika total debit tidak sama dengan total kredit', () => {
        const invalidData: JournalEntryProps = {
            id: '1',
            date: new Date(),
            description: 'Gaji Karyawan',
            items: [
                { accountId: '101', amount: 1000, type: 'DEBIT' },
                { accountId: '201', amount: 900, type: 'KREDIT' }
            ]
        };

        expect(() => new JournalEntry(invalidData)).toThrow('Jurnal tidak balance');
    });
});