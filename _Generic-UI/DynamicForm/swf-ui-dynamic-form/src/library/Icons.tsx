import type { SVGProps } from 'react'

interface IconProps extends SVGProps<SVGSVGElement> {
  path: string
  titleAccess?: string
}

function Icon({ path, titleAccess, ...props }: IconProps) {
  return (
    <svg
      {...props}
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      aria-hidden={titleAccess ? undefined : true}
      role={titleAccess ? 'img' : undefined}
    >
      {titleAccess && <title>{titleAccess}</title>}
      <path d={path} />
    </svg>
  )
}

export const AddRoundedIcon = (props: Omit<IconProps, 'path'>) => (
  <Icon {...props} path="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
)

export const ArrowOutwardRoundedIcon = (props: Omit<IconProps, 'path'>) => (
  <Icon
    {...props}
    path="M6.5 17.5 17 7m0 0H8m9 0v9"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="2"
  />
)

export const CheckCircleOutlineRoundedIcon = (props: Omit<IconProps, 'path'>) => (
  <Icon
    {...props}
    path="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16zm-1-5.2-3-3-1.4 1.4L11 17.6l6.5-6.5-1.4-1.4z"
  />
)

export const CalendarMonthRoundedIcon = (props: Omit<IconProps, 'path'>) => (
  <Icon
    {...props}
    path="M19 4h-1V2h-2v2H8V2H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11zM7 11h3v3H7zm5 0h3v3h-3zm5 0h1v3h-1zM7 15h3v3H7zm5 0h3v3h-3z"
  />
)

export const EventNoteRoundedIcon = (props: Omit<IconProps, 'path'>) => (
  <Icon
    {...props}
    path="M19 4h-1V2h-2v2H8V2H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11zM7 11h10v2H7zm0 4h7v2H7z"
  />
)

export const CloseRoundedIcon = (props: Omit<IconProps, 'path'>) => (
  <Icon
    {...props}
    path="m19 6.4-1.4-1.4-5.6 5.6-5.6-5.6L5 6.4l5.6 5.6L5 17.6 6.4 19l5.6-5.6 5.6 5.6 1.4-1.4-5.6-5.6z"
  />
)

export const ClearRoundedIcon = (props: Omit<IconProps, 'path'>) => (
  <Icon
    {...props}
    path="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm5 13.6L15.6 17 12 13.4 8.4 17 7 15.6 10.6 12 7 8.4 8.4 7 12 10.6 15.6 7 17 8.4 13.4 12z"
  />
)

export const SaveRoundedIcon = (props: Omit<IconProps, 'path'>) => (
  <Icon
    {...props}
    path="M17 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V7zm-5 16a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm3-10H5V5h10z"
  />
)
