import { Button, Container, DisplayLg, Grid, HeadingXl } from '#src/react'
import type { PropsWithChildren } from 'react'

export function PlaceholderSiteHeader({
  children = <DisplayLg>SiteHeader</DisplayLg>
}: PropsWithChildren) {
  return (
    <div className="bg-primary700 text-white py-16">
      <Container className="flex gap-16 items-center">
        <img
          src="https://www.sf.gov/_next/static/media/CCSF_seal_2026_white.ab5a6a95.svg"
          aria-hidden="true"
          className="size-60"
        />
        <div>{children}</div>
      </Container>
    </div>
  )
}

export function PlaceholderSpotlight() {
  return (
    <Container className="mx-0 md:mx-0">
      <div className="bg-primary50 p-20 md:p-28 lg:p-40">
        <Grid className="items-center">
          <img
            className="col-span-full md:col-span-6"
            src="https://via.placeholder.com/400x300/eff0f0/000000"
            alt="placeholder"
          />
          <div className="col-span-full md:col-span-6">
            <HeadingXl>MockSpotlight</HeadingXl>
            <p className="mt-12 mb-20">
              Spotlight description lorem ipsum dolor, sit amet lorem ipsum.
            </p>
            <Button as="a" href="#">
              Button label
            </Button>
          </div>
        </Grid>
      </div>
    </Container>
  )
}
