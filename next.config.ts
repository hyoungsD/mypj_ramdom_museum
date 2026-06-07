import type { NextConfig } from "next";

// const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  /* config options here */

  // console 중복 방지
  reactStrictMode: false,


  // 이미지 호스트
  images: {
    // unoptimized: true,
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'www.emuseum.go.kr'
      }
    ]
  },



  //*** github에 빌드 */
  // 1. 정적 HTML 파일로 빌드하도록 설정 (중요!)
  // output: 'export', 
  // 2. GitHub Pages의 레포지토리 이름을 입력 (앞 뒤에 / 필수)
  // 예: 레포지토리 이름이 'my-loading-app' 이라면 '/my-loading-app/'
  // basePath: isProd ? process.env.NEXT_PUBLIC_BASE_PATH : "",
  // 3. 이미지 배포 최적화 기능 끄기 (GitHub Pages는 Next.js 자체 이미지 서버를 못 씁니다)
  // images: {
  //   unoptimized: true,
  // },

};

export default nextConfig;
