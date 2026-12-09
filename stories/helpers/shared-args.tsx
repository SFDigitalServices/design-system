import * as icons from '#src/react/icons'
import type { ComponentProps, ReactElement } from 'react'
import type { InputType } from 'storybook/internal/csf'

export function mappingInput(
  mapping: Record<string, unknown>
): Partial<InputType> {
  return {
    type: 'string',
    control: 'select',
    options: Object.keys(mapping),
    mapping
  }
}

export function iconComponentInput(
  keys?: Array<keyof typeof icons>
): Partial<InputType> {
  return keys
    ? mappingInput(
        Object.fromEntries(
          // eslint-disable-next-line import-x/namespace
          keys.map((key) => [key, icons[key as keyof typeof icons]])
        )
      )
    : mappingInput(icons)
}

export function renderImage<P = Omit<ComponentProps<'img'>, 'src'>>(
  value: string | ReactElement | null | undefined,
  props?: P
) {
  return typeof value === 'string' ? (
    <img src={value} alt="" {...props} />
  ) : (
    value
  )
}

export const HEADER_IMAGES = {
  ASR: 'https://media.api.sf.gov/original_images/headerimage-Neighborhoods-1.jpg',
  DPH: 'https://media.api.sf.gov/original_images/sf_skyline_small.jpg',
  D8: 'https://media-api-develop.dev.sf.gov/original_images/BOS-Header-District8.jpg',
  PoliceCommission:
    'https://media-api-develop.dev.sf.gov/original_images/Blue_2.jpg',
  SodaTax:
    'https://media-api-develop.dev.sf.gov/original_images/soda_tax_magnet_banner_G9XViP9.jpg'
} as const

export const DEPARTMENT_LOGOS = {
  DPH: 'https://media.api.staging.dev.sf.gov/original_images/sfdph_logo_blue-01.png',
  ASR: 'https://media.api.staging.dev.sf.gov/original_images/ASR_Seal__Logo_Edited_0e6uAcG.jpg',
  PoliceCommission:
    'https://media-api-develop.dev.sf.gov/original_images/Police_Commission_Logo_kbeq2QQ.jpg',
  ReadySF:
    'https://media-api-develop.dev.sf.gov/original_images/ReadySF_Logo.png',
  SodaTax:
    'https://media-api-develop.dev.sf.gov/original_images/SFSodaTax_Logo_Bevel_Cyan.png'
} as const

export type AgencyInfo = {
  title: string
  description?: string
  logoImageUrl?: string
  headerImageUrl?: string
}

export const AGENCIES = {
  ASR: {
    title: 'Assessor-Recorder',
    headerImageUrl: HEADER_IMAGES.ASR,
    logoImageUrl: DEPARTMENT_LOGOS.ASR
  },
  DPH: {
    title: 'Department of Public Health',
    headerImageUrl: HEADER_IMAGES.DPH,
    logoImageUrl: DEPARTMENT_LOGOS.DPH
  },
  PoliceCommission: {
    title: 'Police Commission',
    headerImageUrl: HEADER_IMAGES.PoliceCommission,
    logoImageUrl: DEPARTMENT_LOGOS.PoliceCommission
  }
} satisfies Record<string, AgencyInfo>

export const DISTRICT_SUPERVISORS = {
  D1: {
    href: 'https://www.sf.gov/profile--connie-chan/',
    image:
      'https://media.api.sf.gov/images/D01-Connie_Chan_2025_profile.2e16d0ba.fill-120x120.png',
    name: 'Connie Chan',
    role: 'Supervisor',
    title: 'District 1'
  },
  D2: {
    href: 'https://www.sf.gov/profile--stephen-sherrill/',
    image:
      'https://media.api.sf.gov/images/D02-Stephen_Sherrill_2025_profile.2e16d0ba.fill-120x120.png',
    name: 'Stephen Sherrill',
    role: 'Supervisor',
    title: 'District 2'
  },
  D3: {
    href: 'https://www.sf.gov/profile--danny-sauter/',
    image:
      'https://media.api.sf.gov/images/D03-Danny_Sauter_2025_profile.2e16d0ba.fill-120x120.png',
    name: 'Danny Sauter',
    role: 'Supervisor',
    title: 'District 3'
  },
  D4: {
    href: 'https://www.sf.gov/alan-wong/',
    image:
      'https://media.api.sf.gov/images/D04-Alan_Wong_2026_profile.2e16d0ba.fill-120x120.png',
    name: 'Alan Wong',
    role: 'Supervisor',
    title: 'District 4'
  },
  D5: {
    href: 'https://www.sf.gov/profile--bilal-mahmood/',
    image:
      'https://media.api.sf.gov/images/D05-Bilal_Mahmood_2025_profile.2e16d0ba.fill-120x120.png',
    name: 'Bilal Mahmood',
    role: 'Supervisor',
    title: 'District 5'
  },
  D6: {
    href: 'https://www.sf.gov/profile--matt-dorsey/',
    image:
      'https://media.api.sf.gov/images/D06-Matt_Dorsey_2025_profile.2e16d0ba.fill-120x120.png',
    name: 'Matt Dorsey',
    role: 'Supervisor',
    title: 'District 6'
  },
  D7: {
    href: 'https://www.sf.gov/profile--myrna-melgar/',
    image:
      'https://media.api.sf.gov/images/D07-Myrna_Melgar_2025_profile.2e16d0ba.fill-120x120.png',
    name: 'Myrna Melgar',
    role: 'Supervisor',
    title: 'District 7'
  },
  D8: {
    href: 'https://www.sf.gov/profile--rafael-mandelman/',
    image:
      'https://media.api.sf.gov/images/D08-Rafael_Mandelman_2025_profile.2e16d0ba.fill-120x120.png',
    name: 'Rafael Mandelman',
    role: 'President of the Board',
    title: 'Supervisor'
  },
  D9: {
    href: 'https://www.sf.gov/profile--jackie-fielder/',
    image:
      'https://media.api.sf.gov/images/D09-Jackie-Fielder_2025_profile.2e16d0ba.fill-120x120.png',
    name: 'Jackie Fielder',
    role: 'Supervisor',
    title: 'District 9'
  },
  D10: {
    href: 'https://www.sf.gov/profile--shamann-walton/',
    image:
      'https://media.api.sf.gov/images/D10-Shamann_Walton_2025_profile.2e16d0ba.fill-120x120.png',
    name: 'Shamann Walton',
    role: 'Supervisor',
    title: 'District 10'
  },
  D11: {
    href: 'https://www.sf.gov/profile--chyanne-chen/',
    image:
      'https://media.api.sf.gov/images/D11-Chyanne_Chen_2025_profile.2e16d0ba.fill-120x120.png',
    name: 'Chyanne Chen',
    role: 'Supervisor',
    title: 'District 11'
  }
} satisfies Record<
  string,
  {
    href: string
    image: string
    name: string
    role: string
    title: string
  }
>
