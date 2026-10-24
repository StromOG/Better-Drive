import type { AuthUser } from '@/lib/auth'

export const DEMO_USER: AuthUser = {
  id: 'demo-user-master',
  name: 'Demo Explorer',
  email: 'demo@betterdrive.dev',
  role: 'owner',
  status: 'active',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
}

export function isDemoMode(): boolean {
  if (typeof window === 'undefined') return false
  if (import.meta.env.VITE_DEMO_MODE === 'true') return true
  if (window.location.hostname.includes('github.io')) return true
  if (localStorage.getItem('betterdrive.demo_mode') === 'true') return true
  return false
}

export function activateDemoMode(): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem('betterdrive.demo_mode', 'true')
    localStorage.setItem('betterdrive.accessToken', 'demo-access-token-active')
    localStorage.setItem('betterdrive.refreshToken', 'demo-refresh-token-active')
    localStorage.setItem('betterdrive.user', JSON.stringify(DEMO_USER))
  }
}

// Initial Mock Datasets
const initialFolders = [
  {
    id: 'fld-1',
    name: 'Engineering & Docs',
    color: '#3b82f6',
    iconUrl: 'folder-code',
    parentId: null,
    providerFolderId: 'gdrive-root-1',
    updatedAt: new Date(Date.now() - 3600000 * 4).toISOString(),
  },
  {
    id: 'fld-2',
    name: 'Brand & Design Assets',
    color: '#ec4899',
    iconUrl: 'palette',
    parentId: null,
    providerFolderId: 'gdrive-root-2',
    updatedAt: new Date(Date.now() - 3600000 * 24).toISOString(),
  },
  {
    id: 'fld-3',
    name: 'Database Backups',
    color: '#10b981',
    iconUrl: 'database',
    parentId: null,
    providerFolderId: 's3-bucket-1',
    updatedAt: new Date(Date.now() - 3600000 * 48).toISOString(),
  },
  {
    id: 'fld-4',
    name: 'Marketing Campaigns 2026',
    color: '#f59e0b',
    iconUrl: 'megaphone',
    parentId: null,
    providerFolderId: 'gdrive-root-3',
    updatedAt: new Date(Date.now() - 3600000 * 72).toISOString(),
  },
]

const initialFiles = [
  {
    id: 'file-1',
    name: 'System_Architecture_Blueprint_2026.pdf',
    mimeType: 'application/pdf',
    sizeBytes: '4892400',
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    folderId: 'fld-1',
    connectedAccount: { email: 'eng.team@company.org', provider: 'google' },
    folder: { id: 'fld-1', name: 'Engineering & Docs' },
    starred: true,
  },
  {
    id: 'file-2',
    name: 'Production_Postgres_Dump.sql.gz',
    mimeType: 'application/gzip',
    sizeBytes: '142857600',
    createdAt: new Date(Date.now() - 3600000 * 6).toISOString(),
    folderId: 'fld-3',
    connectedAccount: { email: 'backup-vault-us-east', provider: 's3' },
    folder: { id: 'fld-3', name: 'Database Backups' },
    starred: false,
  },
  {
    id: 'file-3',
    name: 'Product_Launch_Hero_Banner.png',
    mimeType: 'image/png',
    sizeBytes: '2840192',
    createdAt: new Date(Date.now() - 3600000 * 18).toISOString(),
    folderId: 'fld-2',
    connectedAccount: { email: 'design.assets@company.org', provider: 'google' },
    folder: { id: 'fld-2', name: 'Brand & Design Assets' },
    starred: true,
  },
  {
    id: 'file-4',
    name: 'BetterDrive_Keynote_Demo.mp4',
    mimeType: 'video/mp4',
    sizeBytes: '84930200',
    createdAt: new Date(Date.now() - 3600000 * 30).toISOString(),
    folderId: 'fld-4',
    connectedAccount: { email: 'eng.team@company.org', provider: 'google' },
    folder: { id: 'fld-4', name: 'Marketing Campaigns 2026' },
    starred: false,
  },
  {
    id: 'file-5',
    name: 'Q3_Financial_Projections.xlsx',
    mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    sizeBytes: '894000',
    createdAt: new Date(Date.now() - 3600000 * 50).toISOString(),
    folderId: null,
    connectedAccount: { email: 'finance.ops@company.org', provider: 'google' },
    folder: null,
    starred: true,
  },
  {
    id: 'file-6',
    name: 'Kubernetes_Cluster_Manifest.yaml',
    mimeType: 'text/yaml',
    sizeBytes: '42890',
    createdAt: new Date(Date.now() - 3600000 * 60).toISOString(),
    folderId: 'fld-1',
    connectedAccount: { email: 'backup-vault-us-east', provider: 's3' },
    folder: { id: 'fld-1', name: 'Engineering & Docs' },
    starred: false,
  },
]

const initialConnectedAccounts = [
  {
    id: 'acc-1',
    provider: 'google',
    email: 'eng.team@company.org',
    displayName: 'Google Drive — Engineering (2 TB)',
    status: 'connected',
    enabled: true,
    storageQuota: {
      used: '842949672960',
      total: '2199023255552',
    },
  },
  {
    id: 'acc-2',
    provider: 'google',
    email: 'design.assets@company.org',
    displayName: 'Google Drive — Creative Cloud (1 TB)',
    status: 'connected',
    enabled: true,
    storageQuota: {
      used: '322122547200',
      total: '1099511627776',
    },
  },
  {
    id: 'acc-3',
    provider: 's3',
    email: 'backup-vault-us-east-1',
    displayName: 'AWS S3 Coldline Bucket (US-East)',
    status: 'connected',
    enabled: true,
    storageQuota: {
      used: '188743680000',
      total: '5368709120000',
    },
  },
]

function getMockStore() {
  const folders = JSON.parse(localStorage.getItem('betterdrive:mock:folders') || JSON.stringify(initialFolders))
  const files = JSON.parse(localStorage.getItem('betterdrive:mock:files') || JSON.stringify(initialFiles))
  const accounts = JSON.parse(localStorage.getItem('betterdrive:mock:accounts') || JSON.stringify(initialConnectedAccounts))
  return { folders, files, accounts }
}

function saveMockStore(store: { folders?: any[]; files?: any[]; accounts?: any[] }) {
  if (store.folders) localStorage.setItem('betterdrive:mock:folders', JSON.stringify(store.folders))
  if (store.files) localStorage.setItem('betterdrive:mock:files', JSON.stringify(store.files))
  if (store.accounts) localStorage.setItem('betterdrive:mock:accounts', JSON.stringify(store.accounts))
}

export async function handleMockApi<T>(path: string, options: RequestInit = {}): Promise<T> {
  // Artificial micro-delay for realistic network feel
  await new Promise((resolve) => setTimeout(resolve, 80))

  const cleanPath = path.split('?')[0]
  const queryString = path.includes('?') ? path.split('?')[1] : ''
  const searchParams = new URLSearchParams(queryString)
  const method = (options.method || 'GET').toUpperCase()

  const { folders, files, accounts } = getMockStore()

  // 1. Setup Status & Auth
  if (cleanPath === '/auth/setup-status') {
    return { needsOwner: false } as unknown as T
  }

  if (cleanPath === '/auth/login' || cleanPath === '/auth/register') {
    activateDemoMode()
    return {
      accessToken: 'demo-access-token-active',
      refreshToken: 'demo-refresh-token-active',
      user: DEMO_USER,
    } as unknown as T
  }

  if (cleanPath === '/auth/refresh') {
    return { accessToken: 'demo-access-token-active' } as unknown as T
  }

  if (cleanPath === '/auth/google/url') {
    return { configured: false, message: 'Google OAuth disabled in Demo Mode.' } as unknown as T
  }

  if (cleanPath === '/me') {
    return DEMO_USER as unknown as T
  }

  // 2. Storage Metrics & Summaries
  if (cleanPath === '/storage/summary') {
    return {
      totalBytes: '8667244003328', // ~8 TB
      usedBytes: '1353815900160',  // ~1.35 TB
      availableBytes: '7313428103168',
      breakdown: {
        photo: '284019200000',
        video: '584930200000',
        document: '484866500160',
      },
    } as unknown as T
  }

  if (cleanPath === '/storage/breakdown') {
    return {
      photo: '284019200000',
      video: '584930200000',
      document: '484866500160',
    } as unknown as T
  }

  if (cleanPath === '/storage/accounts') {
    return { accounts } as unknown as T
  }

  if (cleanPath === '/connected-accounts' || cleanPath.startsWith('/system/connected-accounts')) {
    return { accounts } as unknown as T
  }

  if (cleanPath === '/system/google-config') {
    return {
      configured: true,
      clientId: 'demo-891048-client.apps.googleusercontent.com',
      redirectUri: 'https://betterdrive.demo/auth/google/callback',
      defaultRedirectUri: 'https://betterdrive.demo/auth/google/callback',
      hasClientSecret: true,
    } as unknown as T
  }

  // 3. Folders
  if (cleanPath === '/folders') {
    if (method === 'POST') {
      const body = options.body ? JSON.parse(options.body as string) : {}
      const newFolder = {
        id: `fld-${Date.now()}`,
        name: body.name || 'New Demo Folder',
        color: body.color || '#3b82f6',
        iconUrl: body.iconUrl || 'folder',
        parentId: body.parentId || null,
        providerFolderId: 'mock-folder-ref',
        updatedAt: new Date().toISOString(),
      }
      folders.unshift(newFolder)
      saveMockStore({ folders })
      return newFolder as unknown as T
    }

    if (searchParams.get('all') === '1') {
      return { folders } as unknown as T
    }

    const parentId = searchParams.get('parentId')
    const filtered = folders.filter((f: any) => (parentId ? f.parentId === parentId : !f.parentId))
    return { folders: filtered } as unknown as T
  }

  // 4. Files
  if (cleanPath === '/files') {
    let result = [...files]
    const kind = searchParams.get('kind')
    const accountId = searchParams.get('accountId')
    const folderId = searchParams.get('folderId')
    const q = searchParams.get('q')?.toLowerCase()

    if (folderId) {
      result = result.filter((f) => f.folderId === folderId)
    }
    if (kind) {
      if (kind === 'image') result = result.filter((f) => f.mimeType.startsWith('image/'))
      if (kind === 'video') result = result.filter((f) => f.mimeType.startsWith('video/'))
      if (kind === 'pdf') result = result.filter((f) => f.mimeType.includes('pdf'))
      if (kind === 'doc') result = result.filter((f) => !f.mimeType.startsWith('image/') && !f.mimeType.startsWith('video/'))
    }
    if (accountId) {
      result = result.filter((f) => f.connectedAccount?.email === accountId)
    }
    if (q) {
      result = result.filter((f) => f.name.toLowerCase().includes(q))
    }

    return { files: result } as unknown as T
  }

  if (cleanPath === '/files/batch' && method === 'PATCH') {
    const body = options.body ? JSON.parse(options.body as string) : {}
    const { fileIds, folderId } = body
    if (Array.isArray(fileIds)) {
      files.forEach((f: any) => {
        if (fileIds.includes(f.id)) {
          f.folderId = folderId
        }
      })
      saveMockStore({ files })
    }
    return { success: true, count: fileIds?.length ?? 0 } as unknown as T
  }

  if (cleanPath.startsWith('/files/') && method === 'DELETE') {
    const fileId = cleanPath.replace('/files/', '')
    const updated = files.filter((f: any) => f.id !== fileId)
    saveMockStore({ files: updated })
    return { success: true } as unknown as T
  }

  // 5. Uploads Mock
  if (cleanPath === '/uploads' || cleanPath.startsWith('/uploads')) {
    const mockUploadedFile = {
      id: `file-${Date.now()}`,
      name: 'Sample_Uploaded_Document.pdf',
      mimeType: 'application/pdf',
      sizeBytes: '1048576',
      createdAt: new Date().toISOString(),
      folderId: null,
      connectedAccount: { email: 'eng.team@company.org', provider: 'google' },
      folder: null,
      starred: false,
    }
    files.unshift(mockUploadedFile)
    saveMockStore({ files })
    return { file: mockUploadedFile } as unknown as T
  }

  // 6. Termius & SFTP Gateway
  if (cleanPath.includes('/sftp')) {
    return {
      enabled: true,
      status: 'online',
      host: 'gateway.betterdrive.demo',
      port: 2222,
      username: 'demo_operator',
      connectedClients: 2,
      fingerprint: 'SHA256:4t7XmK8dZ019Q3kLjVb9R0oXyZaBcDeFgHiJkLmNoPq',
    } as unknown as T
  }

  // 7. Activity Logs
  if (cleanPath === '/audit-logs' || cleanPath === '/activity') {
    return {
      logs: [
        {
          id: 'log-1',
          action: 'FILE_UPLOAD',
          details: 'Uploaded System_Architecture_Blueprint_2026.pdf (4.8 MB)',
          ipAddress: '192.168.1.104',
          createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
          user: DEMO_USER,
        },
        {
          id: 'log-2',
          action: 'STORAGE_SYNC',
          details: 'Synchronized 14 new objects from Google Drive Creative',
          ipAddress: '127.0.0.1',
          createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
          user: DEMO_USER,
        },
        {
          id: 'log-3',
          action: 'SFTP_SESSION',
          details: 'SFTP connection accepted for demo_operator on port 2222',
          ipAddress: '10.0.0.45',
          createdAt: new Date(Date.now() - 3600000 * 12).toISOString(),
          user: DEMO_USER,
        },
        {
          id: 'log-4',
          action: 'S3_SNAPSHOT',
          details: 'Automated snapshot backup verified on AWS S3 Coldline',
          ipAddress: '127.0.0.1',
          createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
          user: DEMO_USER,
        },
      ],
    } as unknown as T
  }

  // 8. Notifications
  if (cleanPath.includes('/notifications')) {
    return {
      notifications: [
        {
          id: 'notif-1',
          title: 'Unified Storage Gateway Online',
          message: 'All 3 storage providers are connected and responsive.',
          read: false,
          createdAt: new Date(Date.now() - 3600000).toISOString(),
        },
        {
          id: 'notif-2',
          title: 'SFTP Gateway Listening',
          message: 'Daemon active on port 2222. Termius profile configured.',
          read: true,
          createdAt: new Date(Date.now() - 3600000 * 8).toISOString(),
        },
      ],
    } as unknown as T
  }

  // 9. API Keys
  if (cleanPath.includes('/api-keys')) {
    return {
      keys: [
        {
          id: 'key-1',
          name: 'CLI Sync Pipeline',
          prefix: 'bd_live_7a9c',
          createdAt: new Date(Date.now() - 3600000 * 480).toISOString(),
          lastUsedAt: new Date(Date.now() - 3600000 * 2).toISOString(),
        },
      ],
    } as unknown as T
  }

  // 10. Members
  if (cleanPath.includes('/members')) {
    return {
      members: [
        DEMO_USER,
        {
          id: 'member-2',
          name: 'Sarah Chen',
          email: 'sarah.c@company.org',
          role: 'admin',
          status: 'active',
          avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
        },
        {
          id: 'member-3',
          name: 'Alex Rivera',
          email: 'alex.r@company.org',
          role: 'member',
          status: 'active',
          avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
        },
      ],
    } as unknown as T
  }

  // 11. Mascot
  if (cleanPath.includes('/mascot')) {
    return { mood: 'idle' } as unknown as T
  }

  // Default fallback for any unmapped endpoint
  return {} as unknown as T
}
