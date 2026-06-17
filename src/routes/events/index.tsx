import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/events/')({
  component: MageEvents,
})

function MageEvents() {
  return <div>Hello "/dashboard/manage-events/"!</div>
}
