const brands=['Porsche','Ferrari','Lamborghini']
export const filters=['All',...brands]
export const cars=[
 ['911 GT3 RS','525 PS','4.0 L flat-six','Naturally aspirated','7-speed PDK','A towering swan-neck rear wing works with movable elements up front. On the straight, the driver can flatten the wing to shed drag.','https://www.porsche.com/international/models/911/911-gt3-rs/911-gt3-rs/'],
 ['Carrera GT','612 PS','5.7 L V10','Naturally aspirated','6-speed manual','The V10 began as a racing engine. A small ceramic clutch let Porsche mount it low in a carbon-fibre chassis, with a wooden gear knob as the driver’s link to it.','https://newsroom.porsche.com/en/2025/history/porsche-25-years-world-premiere-carrera-gt-40609.html'],
 ['296 GTB','830 CV','3.0 L V6','Twin-turbo hybrid','8-speed F1 DCT','Ferrari nestled both turbochargers inside the wide 120-degree V of the engine. An electric motor between the V6 and the gearbox brings the system to 830 CV.','https://www.ferrari.com/content/dam/ferrari-fcom/old/pdf/CS_296_GTB_final_gbr.pdf'],
 ['F40','478 CV','2.9 L V8','Twin-turbo','5-speed manual','Built for Ferrari’s fortieth anniversary, the F40 wears its engineering on the outside. Look through the louvred rear cover and you can see the twin-turbo V8.','https://www.ferrari.com/en-EN/auto/f40'],
 ['Revuelto','1,015 CV','6.5 L V12','Plug-in hybrid','8-speed DCT','Two motors drive the front wheels independently. A third joins the naturally aspirated V12 at the rear, giving the Revuelto its four-wheel-drive punch.','https://www.lamborghini.com/en-en/models/revuelto-models/revuelto'],
 ['Countach LP 5000 QV','455 CV','5.2 L V12','Naturally aspirated','5-speed manual','QV stands for Quattrovalvole. With four valves per cylinder, the 1985 European carburetted V12 made 455 CV under the Countach’s raised engine cover.','https://www.lamborghini.com/en-en/history/milestones']
].map(([model,power,engine,intake,gear,note,url],id)=>{
 const b=Math.floor(id/2),brand=brands[b]
 return {id,model,brand,name:brand+' '+model,power,engine,intake,gear,note,url,src:'./'+id+'.jpg',color:['#39E7F2','#FF5C7A','#C7FF45'][b]}
})
