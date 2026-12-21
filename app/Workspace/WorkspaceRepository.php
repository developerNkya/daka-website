<?php

namespace App\Workspace;

interface WorkspaceRepository
{
    public function findAccount(string $accountId): ?array;

    public function sectionsFor(string $accountId): array;
}
