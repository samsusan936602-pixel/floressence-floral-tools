import type { IconType } from 'react-icons'
import { SiAmericanexpress, SiApplepay, SiDiscover, SiMastercard, SiPaypal, SiVisa } from 'react-icons/si'

type PaymentMarkProps = {
  icon: IconType
  label: string
  className?: string
}

function PaymentMark({ icon: Icon, label, className = '' }: PaymentMarkProps) {
  return (
    <span className={`payment-mark ${className}`} role="img" aria-label={label}>
      <Icon aria-hidden="true" />
    </span>
  )
}

export const VisaIcon = ({ className = '' }: { className?: string }) => <PaymentMark icon={SiVisa} label="Visa" className={`payment-mark--visa ${className}`} />
export const MastercardIcon = ({ className = '' }: { className?: string }) => <PaymentMark icon={SiMastercard} label="Mastercard" className={`payment-mark--mastercard ${className}`} />
export const AmexIcon = ({ className = '' }: { className?: string }) => <PaymentMark icon={SiAmericanexpress} label="American Express" className={`payment-mark--amex ${className}`} />
export const DiscoverIcon = ({ className = '' }: { className?: string }) => <PaymentMark icon={SiDiscover} label="Discover" className={`payment-mark--discover ${className}`} />
export const PaypalIcon = ({ className = '' }: { className?: string }) => <PaymentMark icon={SiPaypal} label="PayPal" className={`payment-mark--paypal ${className}`} />
export const ApplePayIcon = ({ className = '' }: { className?: string }) => <PaymentMark icon={SiApplepay} label="Apple Pay" className={`payment-mark--apple-pay ${className}`} />

export const PaymentIcons = () => (
  <div className="payment-marks" role="group" aria-label="Accepted payment methods">
    <VisaIcon />
    <MastercardIcon />
    <AmexIcon />
    <DiscoverIcon />
    <PaypalIcon />
    <ApplePayIcon />
  </div>
)
