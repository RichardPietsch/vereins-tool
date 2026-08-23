<<<<<<< ours
<<<<<<< ours
import 'next-auth';
declare module 'next-auth' { interface Session { user: { id: string; email?: string | null; name?: string | null } } }
=======
=======
>>>>>>> theirs
import "next-auth";
declare module "next-auth" {
  interface Session {
    user: { id: string; email?: string | null; name?: string | null };
  }
}
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs
