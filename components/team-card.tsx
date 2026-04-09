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
    <div className="bg-[#161616] rounded-2xl p-6 border border-white/[0.05] hover:border-blue-500/20 transition-all duration-300 card-hover text-center">
      {/* Profile Image */}
      <div className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-4 ring-2 ring-blue-500/20">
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
      <p className="text-blue-400 text-xs font-medium mt-1 mb-3">{role}</p>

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
              className="w-8 h-8 rounded-full bg-white/[0.04] hover:bg-blue-500/10 flex items-center justify-center transition-colors"
              aria-label={`${name} LinkedIn`}
              // Update with real links
            >
              <Linkedin className="w-3.5 h-3.5 text-white/50 hover:text-blue-400" />
            </a>
          )}
          {socials.instagram && (
            <a
              href={socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-white/[0.04] hover:bg-blue-500/10 flex items-center justify-center transition-colors"
              aria-label={`${name} Instagram`}
              // Update with real links
            >
              <Instagram className="w-3.5 h-3.5 text-white/50 hover:text-blue-400" />
            </a>
          )}
          {socials.whatsapp && (
            <a
              href={socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-white/[0.04] hover:bg-blue-500/10 flex items-center justify-center transition-colors"
              aria-label={`${name} WhatsApp`}
              // Update with real links
            >
              <MessageCircle className="w-3.5 h-3.5 text-white/50 hover:text-blue-400" />
            </a>
          )}
          {socials.phone && (
            <a
              href={socials.phone}
              className="w-8 h-8 rounded-full bg-white/[0.04] hover:bg-blue-500/10 flex items-center justify-center transition-colors"
              aria-label={`Call ${name}`}
              // Update with real links
            >
              <Phone className="w-3.5 h-3.5 text-white/50 hover:text-blue-400" />
            </a>
          )}
        </div>
      )}
    </div>
  )
}
