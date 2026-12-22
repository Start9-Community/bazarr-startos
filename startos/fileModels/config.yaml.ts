import { FileHelper, z } from '@start9labs/start-sdk'
import { sdk } from '../sdk'

const section = z.looseObject({}).catch({})

export const configYaml = FileHelper.yaml(
  { base: sdk.volumes.main, subpath: '/config/config.yaml' },
  z.looseObject({
    analytics: section,
    auth: section,
    general: z
      .looseObject({
        allowed_hosts: z.array(z.string()).catch([]),
        trusted_proxy: z.array(z.string()).catch([]),
      })
      .catch({ allowed_hosts: [], trusted_proxy: [] }),
    sonarr: section,
    radarr: section,
  }),
)
