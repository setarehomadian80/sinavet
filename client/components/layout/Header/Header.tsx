import Navigation from '@/features/navigation/components/Navigation';
import AnnouncementBar from './AnnouncementBar'
import DesktopHeader from './DesktopHeader';


import MobileHeader from "./MobileHeader";



export default function Header() {
  return (
    <div className='w-full ' dir="rtl">
      <AnnouncementBar />
       <DesktopHeader />
        <MobileHeader />
        <Navigation />
  
    </div>
  )
}
