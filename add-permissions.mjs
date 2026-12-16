import fs from 'node:fs';
const manifest='android/app/src/main/AndroidManifest.xml';
let xml=fs.readFileSync(manifest,'utf8');
const perms=[
 'android.permission.INTERNET',
 'android.permission.RECORD_AUDIO',
 'android.permission.CAMERA',
 'android.permission.ACCESS_COARSE_LOCATION',
 'android.permission.ACCESS_FINE_LOCATION',
 'android.permission.READ_CONTACTS',
 'android.permission.POST_NOTIFICATIONS'
];
for(const p of perms){
 const tag=`    <uses-permission android:name="${p}" />`;
 if(!xml.includes(p)) xml=xml.replace('<application',`${tag}\n    <application`);
}
fs.writeFileSync(manifest,xml);
