<?php

namespace App\Workspace;

final class SampleWorkspaceRepository implements WorkspaceRepository
{
    private const ACCOUNTS = [
        'individual' => ['Individual', 'Amina Mwakalinga', 'Dar es Salaam', [
            'My listings' => [['Office desk', 'Published', 'A used desk available for pickup in Kinondoni.']],
            'Enquiries' => [['Appliance repair', 'Awaiting reply', 'Asked a local provider about a refrigerator repair.']],
        ]],
        'buyer' => ['Buyer', 'Juma Mushi', 'Sample Procurement Team', [
            'My listings' => [['Packaging materials wanted', 'Published', 'Looking for 500 cartons delivered to Dar es Salaam.']],
            'Enquiries' => [['Packaging supply', 'Awaiting reply', 'Enquiry about carton availability and delivery.']],
        ]],
        'supplier' => ['Supplier', 'Neema Mollel', 'Sample Packaging Company', [
            'My listings' => [['Corrugated cartons', 'Published', 'Made-to-order packaging for commercial buyers.']],
            'Enquiries' => [['Carton availability', 'New', 'A buyer asked about the available packaging sizes.']],
        ]],
        'investor' => ['Investor', 'Rehema Msuya', 'Sample Investment Desk', [
            'My listings' => [],
            'Enquiries' => [['General information', 'Awaiting reply', 'Requested information about DaKa services.']],
        ]],
        'partner' => ['Partner', 'Baraka Lema', 'Sample Trade Services', [
            'My listings' => [['Local delivery services', 'Published', 'Delivery services for businesses in Dar es Salaam.']],
            'Enquiries' => [['Service enquiry', 'New', 'A customer asked about delivery coverage.']],
        ]],
        'admin' => ['Administrator', 'DaKa Preview Admin', 'DaKa World', [
            'Listings' => [['Office desk', 'Pending review', 'Sample marketplace listing awaiting review.']],
            'Enquiries' => [['Delivery service enquiry', 'New', 'Sample enquiry awaiting a response.']],
            'Accounts' => [['Sample Packaging Company', 'Active', 'Supplier preview account.']],
        ]],
    ];

    public function findAccount(string $accountId): ?array
    {
        $account = self::ACCOUNTS[$accountId] ?? null;

        return $account ? [
            'id' => $accountId,
            'role' => $account[0],
            'name' => $account[1],
            'organisation' => $account[2],
        ] : null;
    }

    public function sectionsFor(string $accountId): array
    {
        $sections = self::ACCOUNTS[$accountId][3] ?? [];

        return array_map(static fn ($title, $records) => [
            'id' => \Illuminate\Support\Str::slug($title),
            'title' => $title,
            'records' => array_map(static fn ($record) => [
                'title' => $record[0],
                'status' => $record[1],
                'description' => $record[2],
            ], $records),
        ], array_keys($sections), array_values($sections));
    }

    public function previewAccounts(): array
    {
        return array_map($this->findAccount(...), array_keys(self::ACCOUNTS));
    }
}
