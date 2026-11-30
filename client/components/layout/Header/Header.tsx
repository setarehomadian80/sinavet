import AnnouncementBar from './AnnouncementBar'
import DesktopHeader from './DesktopHeader';


import MobileHeader from "./MobileHeader";



export default function Header() {
  return (
    <div className='w-full ' dir="rtl">
      <AnnouncementBar />
       <DesktopHeader />
        <MobileHeader />

  
    </div>
  )
}
