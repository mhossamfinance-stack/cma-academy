// Accounts for the CMA site: a user name and password, no e-mail. Bundled by build.sh into account.js.
// Same Firebase project as the DipIFR site. The app is named, so a sign-in here never signs in there, and each user name
// becomes an address of its own, so a CMA account and a DipIFR account can never share a users/{uid} document.
import {initializeApp} from 'firebase/app';
import {getAuth,onAuthStateChanged,createUserWithEmailAndPassword,signInWithEmailAndPassword,updatePassword,signOut,EmailAuthProvider,reauthenticateWithCredential} from 'firebase/auth';
import {getFirestore,doc,getDoc,runTransaction,serverTimestamp} from 'firebase/firestore/lite';
const cfg=window.FIREBASE_CONFIG;
if(cfg&&cfg.apiKey){
const app=initializeApp(cfg,'cma'),auth=getAuth(app),db=getFirestore(app),AT='@cma-academy.example',ref=uid=>doc(db,'users',uid);
window.ACCOUNT={
 on:f=>onAuthStateChanged(auth,u=>f(u&&{uid:u.uid,name:(u.email||'').replace(AT,'')})),
 up:(name,pw)=>createUserWithEmailAndPassword(auth,name+AT,pw),
 in:(name,pw)=>signInWithEmailAndPassword(auth,name+AT,pw),
 pw:async(old,pw)=>{const u=auth.currentUser;await reauthenticateWithCredential(u,EmailAuthProvider.credential(u.email,old));await updatePassword(u,pw)},
 out:()=>signOut(auth),
 load:async uid=>{const s=await getDoc(ref(uid));return s.exists()?{rev:s.data().rev,data:JSON.parse(s.data().json)}:{rev:0,data:null}},
 // If another device saved since rev, mix() merges its data with ours before writing.
 save:(uid,rev,data,mix)=>runTransaction(db,async t=>{const s=await t.get(ref(uid)),now=s.exists()?s.data().rev:0;let out=data,merged=false;if(now!==rev&&s.exists()){out=mix(JSON.parse(s.data().json));merged=true}t.set(ref(uid),{rev:now+1,json:JSON.stringify(out),at:serverTimestamp()});return{rev:now+1,data:out,merged}})
};
}
