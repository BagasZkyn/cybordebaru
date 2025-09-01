import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Calendar, Clock, MapPin, User } from 'lucide-react'

export function UserCard() {
  // Data dummy user
  const user = {
    name: 'Ahmad Rizki',
    role: 'Siswa PKL',
    school: 'SMK Negeri 1 Jakarta',
    major: 'Teknik Informatika',
    location: 'PT. Teknologi Indonesia',
    totalAttendance: 15,
    status: 'Aktif',
    photo: 'https://i.pravatar.cc/150?u=ahmad_rizki'
  }

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Profil Siswa</CardTitle>
          <Badge variant={user.status === 'Aktif' ? 'default' : 'secondary'}>
            {user.status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary">
              <img
                src={user.photo}
                alt={user.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
          </div>
          <div>
            <h3 className="font-semibold text-lg">{user.name}</h3>
            <p className="text-sm text-muted-foreground">{user.role}</p>
          </div>
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center text-sm">
            <User className="mr-2 h-4 w-4 text-muted-foreground" />
            <span>{user.school} - {user.major}</span>
          </div>
          <div className="flex items-center text-sm">
            <MapPin className="mr-2 h-4 w-4 text-muted-foreground" />
            <span>{user.location}</span>
          </div>
          <div className="flex items-center text-sm">
            <Calendar className="mr-2 h-4 w-4 text-muted-foreground" />
            <span>Total Kehadiran: {user.totalAttendance} hari</span>
          </div>
          <div className="flex items-center text-sm">
            <Clock className="mr-2 h-4 w-4 text-muted-foreground" />
            <span>Terakhir absen: Hari ini, 08:15</span>
          </div>
        </div>
        
        <div className="pt-2">
          <div className="flex justify-between text-sm mb-1">
            <span>Kehadiran Bulan Ini</span>
            <span>15/20 hari</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-primary h-2 rounded-full" style={{ width: '75%' }}></div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}