import { Linkedin, Instagram, MessageCircle, Phone } from 'lucide-react'

interface TeamCardProps {
  name: string
  role: string
  bio: string
  imageUrl: string
  socials?: {
    linkedin?: string
    instagram?: string
    whatsapp?: string
    phone?: string
  }
}

export function TeamCard({ name, role, bio, imageUrl, socials }: TeamCardProps) {
  return (
    <div className="glass-card-hover p-6 text-center">
      {/* Profile Image */}
      <div className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-4 ring-2 ring-[#c8a97e]/25">
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      {/* Name */}
      <h3 className="font-bold text-white text-base">{name}</h3>

      {/* Role */}
      <p className="text-[#c8a97e] text-xs font-medium mt-1 mb-3">{role}</p>

      {/* Bio */}
      <p className="text-white/40 text-[12px] leading-relaxed line-clamp-2 mb-4">
        {bio}
      </p>

      {/* Social Links */}
      {socials && (
        <div className="flex items-center justify-center gap-2">
          {socials.linkedin && (
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-white/[0.04] hover:bg-[#c8a97e]/15 border border-transparent hover:border-[#c8a97e]/20 flex items-center justify-center transition-all duration-300"
              aria-label={`${name} LinkedIn`}
            >
              <Linkedin className="w-3.5 h-3.5 text-white/50 hover:text-[#c8a97e]" />
            </a>
          )}
          {socials.instagram && (
            <a
              href={socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-white/[0.04] hover:bg-[#c8a97e]/15 border border-transparent hover:border-[#c8a97e]/20 flex items-center justify-center transition-all duration-300"
              aria-label={`${name} Instagram`}
            >
              <Instagram className="w-3.5 h-3.5 text-white/50 hover:text-[#c8a97e]" />
            </a>
          )}
          {socials.whatsapp && (
            <a
              href={socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-white/[0.04] hover:bg-[#c8a97e]/15 border border-transparent hover:border-[#c8a97e]/20 flex items-center justify-center transition-all duration-300"
              aria-label={`${name} WhatsApp`}
            >
              <MessageCircle className="w-3.5 h-3.5 text-white/50 hover:text-[#c8a97e]" />
            </a>
          )}
          {socials.phone && (
            <a
              href={socials.phone}
              className="w-8 h-8 rounded-full bg-white/[0.04] hover:bg-[#c8a97e]/15 border border-transparent hover:border-[#c8a97e]/20 flex items-center justify-center transition-all duration-300"
              aria-label={`Call ${name}`}
            >
              <Phone className="w-3.5 h-3.5 text-white/50 hover:text-[#c8a97e]" />
            </a>
          )}
        </div>
      )}
    </div>
  )
}
