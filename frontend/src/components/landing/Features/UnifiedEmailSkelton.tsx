import { useState, useEffect } from 'react';
import { Mail, User } from 'lucide-react';

import { GMAIL_LOGO, OUTLOOK_LOGO } from '@/constatnts';

const UnifiedInboxSkeleton = () => {
  const [animationPhase, setAnimationPhase] = useState(0);

  // Adjust spacing here: GAP values set for clean vertical space
  const DESKTOP_BASE_Y = 120;
  const DESKTOP_GAP = 120;
  const MOBILE_BASE_Y = 50;
  const MOBILE_GAP = 80;

  // You can add other services to this array as needed
  const emailServices = [
    {
      name: 'Gmail',
      logo: GMAIL_LOGO,
      color: '#EA4335',
    },
    {
      name: 'Outlook',
      logo: OUTLOOK_LOGO,
      color: '#0078D4',
    },
    {
      name: 'Yahoo',
      logoSvg: `<svg xmlns="http://www.w3.org/2000/svg" shape-rendering="geometricPrecision" text-rendering="geometricPrecision" image-rendering="optimizeQuality" fill-rule="evenodd" clip-rule="evenodd" viewBox="0 0 512 512"><path fill="#5F01D1" d="M105 0h302c57.927.154 104.846 47.073 105 104.995V407c-.154 57.926-47.073 104.844-104.995 104.998L105 512C47.074 511.844.156 464.926.002 407.003L0 105C.156 47.073 47.074.154 104.997 0H105z"/><path fill="#fff" fill-rule="nonzero" d="M106.598 187.846h56.988l33.184 84.895 33.616-84.895h55.481l-83.545 200.975H146.48l22.871-53.255-62.751-147.72h-.002zm243.879 67.833h-62.144l55.156-132.502 61.917.003-54.929 132.499zm-45.865 12.682c19.067 0 34.523 15.457 34.523 34.521 0 19.065-15.456 34.522-34.523 34.522-19.065 0-34.519-15.457-34.519-34.522 0-19.064 15.456-34.521 34.519-34.521z"/></svg>`,
      color: '#5F01D1',
    },
  ];

  // positions: calculated for both desktop and mobile spacing
  const getPositions = (isMobile: boolean) =>
    emailServices.map((service, idx) => ({
      ...service,
      position: {
        x: isMobile ? 40 : 100,
        y:
          (isMobile ? MOBILE_BASE_Y : DESKTOP_BASE_Y) +
          idx * (isMobile ? MOBILE_GAP : DESKTOP_GAP),
      },
    }));

  const centerHub = { x: 350, y: 200 };
  const userIcon = { x: 600, y: 200 };
  const mobileCenterHub = { x: 200, y: 140 };
  const mobileUserIcon = { x: 320, y: 140 };

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationPhase((prev) => (prev + 1) % 4);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  type Position = { x: number; y: number };

  interface ConnectionLineProps {
    from: Position;
    to: Position;
    color: string;
    animated?: boolean;
  }

  const ConnectionLine = ({
    from,
    to,
    color,
    animated = false,
  }: ConnectionLineProps) => (
    <line
      x1={from.x}
      y1={from.y}
      x2={to.x}
      y2={to.y}
      stroke={color}
      strokeWidth="2"
      opacity={animated ? '0.8' : '0.2'}
      strokeDasharray={animated ? '5,5' : 'none'}
      className={animated ? 'animate-pulse' : ''}
    />
  );

  type EmailService = {
    name: string;
    logo?: string;
    logoSvg?: string;
    color: string;
    position: Position;
  };

  const ServiceNode = ({
    service,
    index,
    isMobile,
    centerHubPos,
  }: {
    service: EmailService;
    index: number;
    isMobile: boolean;
    centerHubPos: Position;
  }) => (
    <g key={service.name}>
      <circle
        cx={service.position.x}
        cy={service.position.y}
        r={isMobile ? '24' : '32'}
        fill="white"
        stroke={service.color}
        strokeWidth={isMobile ? '2.5' : '3'}
        className="drop-shadow-lg"
      />

      {/* Logo */}
      {service.logoSvg ? (
        <foreignObject
          x={service.position.x - (isMobile ? 12 : 16)}
          y={service.position.y - (isMobile ? 12 : 16)}
          width={isMobile ? '24' : '32'}
          height={isMobile ? '24' : '32'}
        >
          <div
            className={`${
              isMobile ? 'w-6 h-6' : 'w-8 h-8'
            } flex items-center justify-center`}
            dangerouslySetInnerHTML={{ __html: service.logoSvg }}
          />
        </foreignObject>
      ) : (
        <image
          href={service.logo}
          x={service.position.x - (isMobile ? 12 : 16)}
          y={service.position.y - (isMobile ? 12 : 16)}
          width={isMobile ? '24' : '32'}
          height={isMobile ? '24' : '32'}
        />
      )}

      {/* Service name */}
      <text
        x={service.position.x}
        y={service.position.y + (isMobile ? 38 : 50)}
        textAnchor="middle"
        className={`text-white ${isMobile ? 'text-xs' : 'text-sm'} font-medium`}
        fill="white"
      >
        {/* {service.name} */}
      </text>

      {/* Connection line */}
      <ConnectionLine
        from={service.position}
        to={centerHubPos}
        color={service.color}
        animated={animationPhase === 1}
      />

      {/* Data flow particles */}
      {animationPhase === 1 && (
        <circle r="3" fill={service.color} className="animate-pulse">
          <animateMotion
            dur="2s"
            repeatCount="indefinite"
            begin={`${index * 0.4}s`}
          >
            <mpath href={`#path-${index}-${isMobile ? 'mobile' : 'desktop'}`} />
          </animateMotion>
        </circle>
      )}
    </g>
  );

  return (
    <div className="flex-1 w-full flex items-center justify-center h-full md:min-h-[400px] min-h-[300px] dark:bg-dot-white/[0.2] bg-dot-black/[0.2] flex-col space-y-4 px-2 sm:px-4">
      {/* Desktop SVG */}
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 700 400"
        className="hidden sm:block w-full h-full max-w-4xl"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <pattern
            id="grid-desktop"
            width="30"
            height="30"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 30 0 L 0 0 0 30"
              fill="none"
              stroke="#333"
              strokeWidth="1"
              opacity="0.05"
            />
          </pattern>
          {/* Desktop animation paths */}
          {getPositions(false).map((service, index) => (
            <path
              key={`path-${index}-desktop`}
              id={`path-${index}-desktop`}
              d={`M ${service.position.x} ${service.position.y} L ${centerHub.x} ${centerHub.y}`}
              fill="none"
              stroke="none"
            />
          ))}
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-desktop)" />

        {/* Email service nodes */}
        {getPositions(false).map((service, index) => (
          <ServiceNode
            key={service.name}
            service={service}
            index={index}
            isMobile={false}
            centerHubPos={centerHub}
          />
        ))}

        {/* Central hub - Desktop */}
        <g>
          <circle
            cx={centerHub.x}
            cy={centerHub.y}
            r="50"
            fill="white"
            stroke="#6366F1"
            strokeWidth="4"
            className="drop-shadow-xl"
          />
          <circle
            cx={centerHub.x}
            cy={centerHub.y}
            r="40"
            fill="#6366F1"
            className={animationPhase === 0 ? 'animate-pulse' : ''}
          />
          <foreignObject
            x={centerHub.x - 12}
            y={centerHub.y - 12}
            width="24"
            height="24"
          >
            {/* <Mail className="text-white w-6 h-6" /> */}
            <img className="w-6 h-6 invert" src="./BetterMail.svg" alt="" />
          </foreignObject>
          <text
            x={centerHub.x}
            y={centerHub.y + 70}
            textAnchor="middle"
            className="text-white text-sm font-semibold"
            fill="white"
          >
            Unified Inbox
          </text>
        </g>
        {/* User icon - Desktop */}
        <g>
          <circle
            cx={userIcon.x}
            cy={userIcon.y}
            r="35"
            fill="white"
            stroke="#10B981"
            strokeWidth="3"
            className="drop-shadow-lg"
          />
          <foreignObject
            x={userIcon.x - 12}
            y={userIcon.y - 12}
            width="24"
            height="24"
          >
            <User className="text-green-600 w-6 h-6" />
          </foreignObject>
          <text
            x={userIcon.x}
            y={userIcon.y + 55}
            textAnchor="middle"
            className="text-white text-sm font-semibold"
            fill="white"
          >
            You
          </text>
          <ConnectionLine
            from={centerHub}
            to={userIcon}
            color="#10B981"
            animated={animationPhase === 2}
          />
        </g>
      </svg>

      {/* Mobile SVG */}
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 350 220"
        className="block sm:hidden w-full h-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <pattern
            id="grid-mobile"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="#333"
              strokeWidth="1"
              opacity="0.05"
            />
          </pattern>
          {/* Mobile animation paths */}
          {getPositions(true).map((service, index) => (
            <path
              key={`path-${index}-mobile`}
              id={`path-${index}-mobile`}
              d={`M ${service.position.x} ${service.position.y} L ${mobileCenterHub.x} ${mobileCenterHub.y}`}
              fill="none"
              stroke="none"
            />
          ))}
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-mobile)" />
        {/* Email service nodes */}
        {getPositions(true).map((service, index) => (
          <ServiceNode
            key={service.name}
            service={service}
            index={index}
            isMobile={true}
            centerHubPos={mobileCenterHub}
          />
        ))}
        {/* Central hub - Mobile */}
        <g>
          <circle
            cx={mobileCenterHub.x}
            cy={mobileCenterHub.y}
            r="32"
            fill="white"
            stroke="#6366F1"
            strokeWidth="3"
            className="drop-shadow-xl"
          />
          <circle
            cx={mobileCenterHub.x}
            cy={mobileCenterHub.y}
            r="26"
            fill="#6366F1"
            className={animationPhase === 0 ? 'animate-pulse' : ''}
          />
          <foreignObject
            x={mobileCenterHub.x - 10}
            y={mobileCenterHub.y - 10}
            width="20"
            height="20"
          >
            <Mail className="text-white w-5 h-5" />
          </foreignObject>
          <text
            x={mobileCenterHub.x}
            y={mobileCenterHub.y + 48}
            textAnchor="middle"
            className="text-white text-xs font-semibold"
            fill="white"
          >
            Unified Inbox
          </text>
        </g>
        {/* User icon - Mobile */}
        <g>
          <circle
            cx={mobileUserIcon.x}
            cy={mobileUserIcon.y}
            r="26"
            fill="white"
            stroke="#10B981"
            strokeWidth="2.5"
            className="drop-shadow-lg"
          />
          <foreignObject
            x={mobileUserIcon.x - 10}
            y={mobileUserIcon.y - 10}
            width="20"
            height="20"
          >
            <User className="text-green-600 w-5 h-5" />
          </foreignObject>
          <text
            x={mobileUserIcon.x}
            y={mobileUserIcon.y + 42}
            textAnchor="middle"
            className="text-white text-xs font-semibold"
            fill="white"
          >
            You
          </text>
          <ConnectionLine
            from={mobileCenterHub}
            to={mobileUserIcon}
            color="#10B981"
            animated={animationPhase === 2}
          />
        </g>
      </svg>

      {/* Bottom info */}
      <div className="mt-2 sm:mt-4 text-center px-2">
        <h2 className="text-lg sm:text-xl font-bold text-white mb-1 sm:mb-2">
          Unified Email Management
        </h2>
        <p className="text-gray-400 text-xs sm:text-sm">
          All your email accounts connected in one intelligent hub
        </p>
      </div>
    </div>
  );
};

export default UnifiedInboxSkeleton;
