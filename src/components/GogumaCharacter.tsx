'use client'

export default function GogumaCharacter({ size = 120, mood = 'happy' }: { size?: number; mood?: 'happy' | 'wink' | 'cool' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* 고구마 몸통 */}
      <ellipse cx="60" cy="72" rx="42" ry="30" fill="#C2601A" />
      <ellipse cx="60" cy="70" rx="42" ry="30" fill="#D4752A" />
      {/* 하이라이트 */}
      <ellipse cx="45" cy="60" rx="12" ry="7" fill="#E8903D" opacity="0.6" />
      {/* 꼭지 */}
      <path d="M52 42 C50 30 58 22 60 20 C62 22 70 30 68 42" fill="#5A8A3C" />
      <path d="M55 40 C53 28 60 20 60 20 C60 20 67 28 65 40" fill="#6FA44A" />
      {/* 잎사귀 */}
      <path d="M60 20 C55 12 42 14 40 22 C48 20 55 24 60 20Z" fill="#6FA44A" />
      <path d="M60 20 C65 12 78 14 80 22 C72 20 65 24 60 20Z" fill="#5A8A3C" />
      {/* 얼굴 */}
      {/* 눈 */}
      {mood === 'cool' ? (
        <>
          <path d="M45 65 Q50 62 55 65" stroke="#3D1F0A" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M65 65 Q70 62 75 65" stroke="#3D1F0A" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </>
      ) : mood === 'wink' ? (
        <>
          <circle cx="50" cy="65" r="4" fill="#3D1F0A" />
          <circle cx="51" cy="63" r="1.5" fill="white" />
          <path d="M67 63 Q70 67 73 63" stroke="#3D1F0A" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </>
      ) : (
        <>
          <circle cx="50" cy="65" r="4" fill="#3D1F0A" />
          <circle cx="70" cy="65" r="4" fill="#3D1F0A" />
          <circle cx="51" cy="63" r="1.5" fill="white" />
          <circle cx="71" cy="63" r="1.5" fill="white" />
        </>
      )}
      {/* 볼터치 */}
      <ellipse cx="42" cy="72" rx="6" ry="3.5" fill="#FF9B7A" opacity="0.5" />
      <ellipse cx="78" cy="72" rx="6" ry="3.5" fill="#FF9B7A" opacity="0.5" />
      {/* 입 */}
      <path d="M54 76 Q60 82 66 76" stroke="#3D1F0A" strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  )
}
