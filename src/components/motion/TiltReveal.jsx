import Reveal from '../ui/Reveal'
import useTilt from './useTilt'
import useFinePointer from './useFinePointer'

// Reveal-on-scroll + 3D cursor tilt + slight hover lift, in one element.
export default function TiltReveal({ max = 6, lift = true, ...props }) {
  const tilt = useTilt({ max })
  const fine = useFinePointer()
  return <Reveal {...props} {...tilt} {...(fine && lift ? { whileHover: { y: -5, transition: { type: 'spring', stiffness: 300, damping: 22 } } } : {})} />
}
