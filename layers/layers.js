var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Zona_Estudio_1 = new ol.format.GeoJSON();
var features_Zona_Estudio_1 = format_Zona_Estudio_1.readFeatures(json_Zona_Estudio_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Zona_Estudio_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Zona_Estudio_1.addFeatures(features_Zona_Estudio_1);
var lyr_Zona_Estudio_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Zona_Estudio_1, 
                style: style_Zona_Estudio_1,
                popuplayertitle: 'Zona_Estudio',
                interactive: true,
                title: '<img src="styles/legend/Zona_Estudio_1.png" /> Zona_Estudio'
            });
var format_Suelo_Sedimiento_2 = new ol.format.GeoJSON();
var features_Suelo_Sedimiento_2 = format_Suelo_Sedimiento_2.readFeatures(json_Suelo_Sedimiento_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Suelo_Sedimiento_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Suelo_Sedimiento_2.addFeatures(features_Suelo_Sedimiento_2);
var lyr_Suelo_Sedimiento_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Suelo_Sedimiento_2, 
                style: style_Suelo_Sedimiento_2,
                popuplayertitle: 'Suelo_Sedimiento',
                interactive: true,
    title: 'Suelo_Sedimiento<br />\
    <img src="styles/legend/Suelo_Sedimiento_2_0.png" /> 1978<br />\
    <img src="styles/legend/Suelo_Sedimiento_2_1.png" /> 1985<br />\
    <img src="styles/legend/Suelo_Sedimiento_2_2.png" /> 1990<br />\
    <img src="styles/legend/Suelo_Sedimiento_2_3.png" /> 2000<br />\
    <img src="styles/legend/Suelo_Sedimiento_2_4.png" /> 2008<br />\
    <img src="styles/legend/Suelo_Sedimiento_2_5.png" /> 2011<br />\
    <img src="styles/legend/Suelo_Sedimiento_2_6.png" /> 2014<br />\
    <img src="styles/legend/Suelo_Sedimiento_2_7.png" /> 2018<br />\
    <img src="styles/legend/Suelo_Sedimiento_2_8.png" /> <br />' });
var format_VEGETACION_3 = new ol.format.GeoJSON();
var features_VEGETACION_3 = format_VEGETACION_3.readFeatures(json_VEGETACION_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_VEGETACION_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_VEGETACION_3.addFeatures(features_VEGETACION_3);
var lyr_VEGETACION_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_VEGETACION_3, 
                style: style_VEGETACION_3,
                popuplayertitle: 'VEGETACION',
                interactive: true,
    title: 'VEGETACION<br />\
    <img src="styles/legend/VEGETACION_3_0.png" /> 1978.00000000000<br />\
    <img src="styles/legend/VEGETACION_3_1.png" /> 1985.00000000000<br />\
    <img src="styles/legend/VEGETACION_3_2.png" /> 1990.00000000000<br />\
    <img src="styles/legend/VEGETACION_3_3.png" /> 2000.00000000000<br />\
    <img src="styles/legend/VEGETACION_3_4.png" /> 2008.00000000000<br />\
    <img src="styles/legend/VEGETACION_3_5.png" /> 2011.00000000000<br />\
    <img src="styles/legend/VEGETACION_3_6.png" /> 2014.00000000000<br />\
    <img src="styles/legend/VEGETACION_3_7.png" /> 2018.00000000000<br />\
    <img src="styles/legend/VEGETACION_3_8.png" /> <br />' });
var format_Vegetacion_Area_Ao_4 = new ol.format.GeoJSON();
var features_Vegetacion_Area_Ao_4 = format_Vegetacion_Area_Ao_4.readFeatures(json_Vegetacion_Area_Ao_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Vegetacion_Area_Ao_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Vegetacion_Area_Ao_4.addFeatures(features_Vegetacion_Area_Ao_4);
var lyr_Vegetacion_Area_Ao_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Vegetacion_Area_Ao_4, 
                style: style_Vegetacion_Area_Ao_4,
                popuplayertitle: 'Vegetacion_Area_Año',
                interactive: true,
    title: 'Vegetacion_Area_Año<br />\
    <img src="styles/legend/Vegetacion_Area_Ao_4_0.png" /> <br />\
    <img src="styles/legend/Vegetacion_Area_Ao_4_1.png" /> 1978.00000000000<br />\
    <img src="styles/legend/Vegetacion_Area_Ao_4_2.png" /> 1985.00000000000<br />\
    <img src="styles/legend/Vegetacion_Area_Ao_4_3.png" /> 1990.00000000000<br />\
    <img src="styles/legend/Vegetacion_Area_Ao_4_4.png" /> 2000.00000000000<br />\
    <img src="styles/legend/Vegetacion_Area_Ao_4_5.png" /> 2008.00000000000<br />\
    <img src="styles/legend/Vegetacion_Area_Ao_4_6.png" /> 2011.00000000000<br />\
    <img src="styles/legend/Vegetacion_Area_Ao_4_7.png" /> 2014.00000000000<br />\
    <img src="styles/legend/Vegetacion_Area_Ao_4_8.png" /> 2018.00000000000<br />' });
var format_BORDE_CUERPO_DE_AGUA_5 = new ol.format.GeoJSON();
var features_BORDE_CUERPO_DE_AGUA_5 = format_BORDE_CUERPO_DE_AGUA_5.readFeatures(json_BORDE_CUERPO_DE_AGUA_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BORDE_CUERPO_DE_AGUA_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BORDE_CUERPO_DE_AGUA_5.addFeatures(features_BORDE_CUERPO_DE_AGUA_5);
var lyr_BORDE_CUERPO_DE_AGUA_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BORDE_CUERPO_DE_AGUA_5, 
                style: style_BORDE_CUERPO_DE_AGUA_5,
                popuplayertitle: 'BORDE_CUERPO_DE_AGUA',
                interactive: true,
    title: 'BORDE_CUERPO_DE_AGUA<br />\
    <img src="styles/legend/BORDE_CUERPO_DE_AGUA_5_0.png" /> 1978.00000000000<br />\
    <img src="styles/legend/BORDE_CUERPO_DE_AGUA_5_1.png" /> 1985.00000000000<br />\
    <img src="styles/legend/BORDE_CUERPO_DE_AGUA_5_2.png" /> 1990.00000000000<br />\
    <img src="styles/legend/BORDE_CUERPO_DE_AGUA_5_3.png" /> 2000.00000000000<br />\
    <img src="styles/legend/BORDE_CUERPO_DE_AGUA_5_4.png" /> 2008.00000000000<br />\
    <img src="styles/legend/BORDE_CUERPO_DE_AGUA_5_5.png" /> 2011.00000000000<br />\
    <img src="styles/legend/BORDE_CUERPO_DE_AGUA_5_6.png" /> 2014.00000000000<br />\
    <img src="styles/legend/BORDE_CUERPO_DE_AGUA_5_7.png" /> 2018.00000000000<br />\
    <img src="styles/legend/BORDE_CUERPO_DE_AGUA_5_8.png" /> <br />' });
var format_AREA_CUERPO_DE_AGUA_6 = new ol.format.GeoJSON();
var features_AREA_CUERPO_DE_AGUA_6 = format_AREA_CUERPO_DE_AGUA_6.readFeatures(json_AREA_CUERPO_DE_AGUA_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AREA_CUERPO_DE_AGUA_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AREA_CUERPO_DE_AGUA_6.addFeatures(features_AREA_CUERPO_DE_AGUA_6);
var lyr_AREA_CUERPO_DE_AGUA_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AREA_CUERPO_DE_AGUA_6, 
                style: style_AREA_CUERPO_DE_AGUA_6,
                popuplayertitle: 'AREA_CUERPO_DE_AGUA',
                interactive: true,
    title: 'AREA_CUERPO_DE_AGUA<br />\
    <img src="styles/legend/AREA_CUERPO_DE_AGUA_6_0.png" /> 0<br />\
    <img src="styles/legend/AREA_CUERPO_DE_AGUA_6_1.png" /> 1978.00000000000<br />\
    <img src="styles/legend/AREA_CUERPO_DE_AGUA_6_2.png" /> 1985.00000000000<br />\
    <img src="styles/legend/AREA_CUERPO_DE_AGUA_6_3.png" /> 1990.00000000000<br />\
    <img src="styles/legend/AREA_CUERPO_DE_AGUA_6_4.png" /> 2000.00000000000<br />\
    <img src="styles/legend/AREA_CUERPO_DE_AGUA_6_5.png" /> 2008.00000000000<br />\
    <img src="styles/legend/AREA_CUERPO_DE_AGUA_6_6.png" /> 2011.00000000000<br />\
    <img src="styles/legend/AREA_CUERPO_DE_AGUA_6_7.png" /> 2014.00000000000<br />\
    <img src="styles/legend/AREA_CUERPO_DE_AGUA_6_8.png" /> 2018.00000000000<br />\
    <img src="styles/legend/AREA_CUERPO_DE_AGUA_6_9.png" /> <br />' });
var format_BORDE_DE_RIO_7 = new ol.format.GeoJSON();
var features_BORDE_DE_RIO_7 = format_BORDE_DE_RIO_7.readFeatures(json_BORDE_DE_RIO_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BORDE_DE_RIO_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BORDE_DE_RIO_7.addFeatures(features_BORDE_DE_RIO_7);
var lyr_BORDE_DE_RIO_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BORDE_DE_RIO_7, 
                style: style_BORDE_DE_RIO_7,
                popuplayertitle: 'BORDE_DE_RIO',
                interactive: true,
    title: 'BORDE_DE_RIO<br />\
    <img src="styles/legend/BORDE_DE_RIO_7_0.png" /> 1978.00000000000<br />\
    <img src="styles/legend/BORDE_DE_RIO_7_1.png" /> 1985.00000000000<br />\
    <img src="styles/legend/BORDE_DE_RIO_7_2.png" /> 1990.00000000000<br />\
    <img src="styles/legend/BORDE_DE_RIO_7_3.png" /> 2000.00000000000<br />\
    <img src="styles/legend/BORDE_DE_RIO_7_4.png" /> 2008.00000000000<br />\
    <img src="styles/legend/BORDE_DE_RIO_7_5.png" /> 2011.00000000000<br />\
    <img src="styles/legend/BORDE_DE_RIO_7_6.png" /> 2014.00000000000<br />\
    <img src="styles/legend/BORDE_DE_RIO_7_7.png" /> 2018.00000000000<br />\
    <img src="styles/legend/BORDE_DE_RIO_7_8.png" /> <br />' });
var format_AREA_DE_RIO_8 = new ol.format.GeoJSON();
var features_AREA_DE_RIO_8 = format_AREA_DE_RIO_8.readFeatures(json_AREA_DE_RIO_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AREA_DE_RIO_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AREA_DE_RIO_8.addFeatures(features_AREA_DE_RIO_8);
var lyr_AREA_DE_RIO_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AREA_DE_RIO_8, 
                style: style_AREA_DE_RIO_8,
                popuplayertitle: 'AREA_DE_RIO',
                interactive: true,
    title: 'AREA_DE_RIO<br />\
    <img src="styles/legend/AREA_DE_RIO_8_0.png" /> 1978.00000000000<br />\
    <img src="styles/legend/AREA_DE_RIO_8_1.png" /> 1985.00000000000<br />\
    <img src="styles/legend/AREA_DE_RIO_8_2.png" /> 1990.00000000000<br />\
    <img src="styles/legend/AREA_DE_RIO_8_3.png" /> 2000.00000000000<br />\
    <img src="styles/legend/AREA_DE_RIO_8_4.png" /> 2008.00000000000<br />\
    <img src="styles/legend/AREA_DE_RIO_8_5.png" /> 2011.00000000000<br />\
    <img src="styles/legend/AREA_DE_RIO_8_6.png" /> 2014.00000000000<br />\
    <img src="styles/legend/AREA_DE_RIO_8_7.png" /> 2018.00000000000<br />\
    <img src="styles/legend/AREA_DE_RIO_8_8.png" /> <br />' });
var format_ReservasCampesinas_9 = new ol.format.GeoJSON();
var features_ReservasCampesinas_9 = format_ReservasCampesinas_9.readFeatures(json_ReservasCampesinas_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ReservasCampesinas_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ReservasCampesinas_9.addFeatures(features_ReservasCampesinas_9);
var lyr_ReservasCampesinas_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ReservasCampesinas_9, 
                style: style_ReservasCampesinas_9,
                popuplayertitle: 'ReservasCampesinas',
                interactive: true,
                title: '<img src="styles/legend/ReservasCampesinas_9.png" /> ReservasCampesinas'
            });
var format_Municipios_10 = new ol.format.GeoJSON();
var features_Municipios_10 = format_Municipios_10.readFeatures(json_Municipios_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Municipios_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Municipios_10.addFeatures(features_Municipios_10);
var lyr_Municipios_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Municipios_10, 
                style: style_Municipios_10,
                popuplayertitle: 'Municipios',
                interactive: true,
                title: '<img src="styles/legend/Municipios_10.png" /> Municipios'
            });
var format_ZonaUrbana_11 = new ol.format.GeoJSON();
var features_ZonaUrbana_11 = format_ZonaUrbana_11.readFeatures(json_ZonaUrbana_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ZonaUrbana_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZonaUrbana_11.addFeatures(features_ZonaUrbana_11);
var lyr_ZonaUrbana_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZonaUrbana_11, 
                style: style_ZonaUrbana_11,
                popuplayertitle: 'ZonaUrbana',
                interactive: true,
                title: '<img src="styles/legend/ZonaUrbana_11.png" /> ZonaUrbana'
            });
var format_RedVial_12 = new ol.format.GeoJSON();
var features_RedVial_12 = format_RedVial_12.readFeatures(json_RedVial_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RedVial_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RedVial_12.addFeatures(features_RedVial_12);
var lyr_RedVial_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RedVial_12, 
                style: style_RedVial_12,
                popuplayertitle: 'RedVial',
                interactive: true,
                title: '<img src="styles/legend/RedVial_12.png" /> RedVial'
            });
var format_ZonaRiesgo_13 = new ol.format.GeoJSON();
var features_ZonaRiesgo_13 = format_ZonaRiesgo_13.readFeatures(json_ZonaRiesgo_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ZonaRiesgo_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZonaRiesgo_13.addFeatures(features_ZonaRiesgo_13);
var lyr_ZonaRiesgo_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZonaRiesgo_13, 
                style: style_ZonaRiesgo_13,
                popuplayertitle: 'ZonaRiesgo',
                interactive: true,
                title: '<img src="styles/legend/ZonaRiesgo_13.png" /> ZonaRiesgo'
            });
var format_Urb_Riesgo_14 = new ol.format.GeoJSON();
var features_Urb_Riesgo_14 = format_Urb_Riesgo_14.readFeatures(json_Urb_Riesgo_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Urb_Riesgo_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Urb_Riesgo_14.addFeatures(features_Urb_Riesgo_14);
var lyr_Urb_Riesgo_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Urb_Riesgo_14, 
                style: style_Urb_Riesgo_14,
                popuplayertitle: 'Urb_Riesgo',
                interactive: true,
                title: '<img src="styles/legend/Urb_Riesgo_14.png" /> Urb_Riesgo'
            });
var format_Urb_Riesgo_COD_CPOB_15 = new ol.format.GeoJSON();
var features_Urb_Riesgo_COD_CPOB_15 = format_Urb_Riesgo_COD_CPOB_15.readFeatures(json_Urb_Riesgo_COD_CPOB_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Urb_Riesgo_COD_CPOB_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Urb_Riesgo_COD_CPOB_15.addFeatures(features_Urb_Riesgo_COD_CPOB_15);
var lyr_Urb_Riesgo_COD_CPOB_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Urb_Riesgo_COD_CPOB_15, 
                style: style_Urb_Riesgo_COD_CPOB_15,
                popuplayertitle: 'Urb_Riesgo_COD_CPOB',
                interactive: true,
                title: '<img src="styles/legend/Urb_Riesgo_COD_CPOB_15.png" /> Urb_Riesgo_COD_CPOB'
            });
var format_ReservaCampesina_Riesgo_16 = new ol.format.GeoJSON();
var features_ReservaCampesina_Riesgo_16 = format_ReservaCampesina_Riesgo_16.readFeatures(json_ReservaCampesina_Riesgo_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ReservaCampesina_Riesgo_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ReservaCampesina_Riesgo_16.addFeatures(features_ReservaCampesina_Riesgo_16);
var lyr_ReservaCampesina_Riesgo_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ReservaCampesina_Riesgo_16, 
                style: style_ReservaCampesina_Riesgo_16,
                popuplayertitle: 'ReservaCampesina_Riesgo',
                interactive: true,
                title: '<img src="styles/legend/ReservaCampesina_Riesgo_16.png" /> ReservaCampesina_Riesgo'
            });
var format_ReservaCampesina_Riesgo_Ao_17 = new ol.format.GeoJSON();
var features_ReservaCampesina_Riesgo_Ao_17 = format_ReservaCampesina_Riesgo_Ao_17.readFeatures(json_ReservaCampesina_Riesgo_Ao_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ReservaCampesina_Riesgo_Ao_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ReservaCampesina_Riesgo_Ao_17.addFeatures(features_ReservaCampesina_Riesgo_Ao_17);
var lyr_ReservaCampesina_Riesgo_Ao_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ReservaCampesina_Riesgo_Ao_17, 
                style: style_ReservaCampesina_Riesgo_Ao_17,
                popuplayertitle: 'ReservaCampesina_Riesgo_Año',
                interactive: true,
                title: '<img src="styles/legend/ReservaCampesina_Riesgo_Ao_17.png" /> ReservaCampesina_Riesgo_Año'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_Zona_Estudio_1.setVisible(true);lyr_Suelo_Sedimiento_2.setVisible(true);lyr_VEGETACION_3.setVisible(true);lyr_Vegetacion_Area_Ao_4.setVisible(true);lyr_BORDE_CUERPO_DE_AGUA_5.setVisible(true);lyr_AREA_CUERPO_DE_AGUA_6.setVisible(true);lyr_BORDE_DE_RIO_7.setVisible(true);lyr_AREA_DE_RIO_8.setVisible(true);lyr_ReservasCampesinas_9.setVisible(true);lyr_Municipios_10.setVisible(true);lyr_ZonaUrbana_11.setVisible(true);lyr_RedVial_12.setVisible(true);lyr_ZonaRiesgo_13.setVisible(true);lyr_Urb_Riesgo_14.setVisible(true);lyr_Urb_Riesgo_COD_CPOB_15.setVisible(true);lyr_ReservaCampesina_Riesgo_16.setVisible(true);lyr_ReservaCampesina_Riesgo_Ao_17.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_Zona_Estudio_1,lyr_Suelo_Sedimiento_2,lyr_VEGETACION_3,lyr_Vegetacion_Area_Ao_4,lyr_BORDE_CUERPO_DE_AGUA_5,lyr_AREA_CUERPO_DE_AGUA_6,lyr_BORDE_DE_RIO_7,lyr_AREA_DE_RIO_8,lyr_ReservasCampesinas_9,lyr_Municipios_10,lyr_ZonaUrbana_11,lyr_RedVial_12,lyr_ZonaRiesgo_13,lyr_Urb_Riesgo_14,lyr_Urb_Riesgo_COD_CPOB_15,lyr_ReservaCampesina_Riesgo_16,lyr_ReservaCampesina_Riesgo_Ao_17];
lyr_Zona_Estudio_1.set('fieldAliases', {'Id': 'Id', 'Zona': 'Zona', });
lyr_Suelo_Sedimiento_2.set('fieldAliases', {'Id': 'Id', 'AÑO': 'AÑO', 'AREA': 'AREA', 'PERIMETRO': 'PERIMETRO', 'TIPO': 'TIPO', 'HUMEDAD': 'HUMEDAD', });
lyr_VEGETACION_3.set('fieldAliases', {'Id': 'Id', 'AÑO': 'AÑO', 'ZONA': 'ZONA', 'AREA': 'AREA', 'PERIMETRO': 'PERIMETRO', 'UBICACION': 'UBICACION', });
lyr_Vegetacion_Area_Ao_4.set('fieldAliases', {'AÑO': 'AÑO', 'SUM_AREA': 'SUM_AREA', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_BORDE_CUERPO_DE_AGUA_5.set('fieldAliases', {'Id': 'Id', 'Longitud': 'Longitud', 'AÑO': 'AÑO', 'ZONA': 'ZONA', 'NOMBRE': 'NOMBRE', 'UBICACION': 'UBICACION', });
lyr_AREA_CUERPO_DE_AGUA_6.set('fieldAliases', {'Id': 'Id', 'AÑO': 'AÑO', 'AREA': 'AREA', 'PERIMETRO': 'PERIMETRO', 'ZONA': 'ZONA', 'NOMBRE': 'NOMBRE', 'TIPO': 'TIPO', 'REGIMEN': 'REGIMEN', });
lyr_BORDE_DE_RIO_7.set('fieldAliases', {'Id': 'Id', 'Longitud': 'Longitud', 'AÑO': 'AÑO', 'ZONA': 'ZONA', 'NOMBRE': 'NOMBRE', 'LADO': 'LADO', });
lyr_AREA_DE_RIO_8.set('fieldAliases', {'Id': 'Id', 'AÑO': 'AÑO', 'ZONA': 'ZONA', 'LONGITUD': 'LONGITUD', 'AREA': 'AREA', 'NOMBRE': 'NOMBRE', });
lyr_ReservasCampesinas_9.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'ID_ZRC_C': 'ID_ZRC_C', 'NOMBRE_ZON': 'NOMBRE_ZON', 'CODIGO_DEP': 'CODIGO_DEP', 'DEPARTAMEN': 'DEPARTAMEN', 'MUNICIPIOS': 'MUNICIPIOS', 'TIPO_ACTO': 'TIPO_ACTO', 'ACTO_ADMIN': 'ACTO_ADMIN', 'Año': 'Año', 'Area_HA': 'Area_HA', 'FECHA_CONS': 'FECHA_CONS', 'NUM_HABITA': 'NUM_HABITA', 'TRASLAPE_L': 'TRASLAPE_L', 'GlobalID': 'GlobalID', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_Municipios_10.set('fieldAliases', {'MpCodigo': 'MpCodigo', 'MpNombre': 'MpNombre', 'MpArea': 'MpArea', 'MpNorma': 'MpNorma', 'MpCategor': 'MpCategor', 'MpAltitud': 'MpAltitud', 'Restriccio': 'Restriccio', 'Depto': 'Depto', 'SHAPE_Leng': 'SHAPE_Leng', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Area': 'Shape_Area', });
lyr_ZonaUrbana_11.set('fieldAliases', {'COD_DPTO': 'COD_DPTO', 'COD_MPIO': 'COD_MPIO', 'COD_CPOB': 'COD_CPOB', 'COD_SECT': 'COD_SECT', 'COD_SECC': 'COD_SECC', 'SHAPE_Leng': 'SHAPE_Leng', 'SECU_CCDGO': 'SECU_CCDGO', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Area': 'Shape_Area', });
lyr_RedVial_12.set('fieldAliases', {'categoria': 'categoria', 'codigotram': 'codigotram', 'posterefer': 'posterefer', 'distanciai': 'distanciai', 'posteref_1': 'posteref_1', 'distanciaf': 'distanciaf', 'nombreruta': 'nombreruta', 'sector': 'sector', 'administra': 'administra', 'grupoadmin': 'grupoadmin', 'superficie': 'superficie', 'calzada': 'calzada', 'ruta': 'ruta', 'fuente': 'fuente', 'globalid': 'globalid', 'nombretram': 'nombretram', 'created_us': 'created_us', 'created_da': 'created_da', 'last_edite': 'last_edite', 'last_edi_1': 'last_edi_1', 'territoria': 'territoria', 'revisiones': 'revisiones', 'Shape_Leng': 'Shape_Leng', });
lyr_ZonaRiesgo_13.set('fieldAliases', {'AÑO': 'AÑO', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_Urb_Riesgo_14.set('fieldAliases', {'FID_AREA_D': 'FID_AREA_D', 'AÑO': 'AÑO', 'FID_Projec': 'FID_Projec', 'COD_DPTO': 'COD_DPTO', 'COD_MPIO': 'COD_MPIO', 'COD_CPOB': 'COD_CPOB', 'COD_SECT': 'COD_SECT', 'COD_SECC': 'COD_SECC', 'SHAPE_Leng': 'SHAPE_Leng', 'SECU_CCDGO': 'SECU_CCDGO', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Area': 'Shape_Area', });
lyr_Urb_Riesgo_COD_CPOB_15.set('fieldAliases', {'COD_CPOB': 'COD_CPOB', 'SUM_Shape_': 'SUM_Shape_', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_ReservaCampesina_Riesgo_16.set('fieldAliases', {'FID_AREA_D': 'FID_AREA_D', 'AÑO': 'AÑO', 'FID_Projec': 'FID_Projec', 'OBJECTID_1': 'OBJECTID_1', 'ID_ZRC_C': 'ID_ZRC_C', 'NOMBRE_ZON': 'NOMBRE_ZON', 'CODIGO_DEP': 'CODIGO_DEP', 'DEPARTAMEN': 'DEPARTAMEN', 'MUNICIPIOS': 'MUNICIPIOS', 'TIPO_ACTO': 'TIPO_ACTO', 'ACTO_ADMIN': 'ACTO_ADMIN', 'Año_1': 'Año_1', 'Area_HA': 'Area_HA', 'FECHA_CONS': 'FECHA_CONS', 'NUM_HABITA': 'NUM_HABITA', 'TRASLAPE_L': 'TRASLAPE_L', 'GlobalID': 'GlobalID', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_ReservaCampesina_Riesgo_Ao_17.set('fieldAliases', {'AÑO': 'AÑO', 'SUM_Shape_': 'SUM_Shape_', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_Zona_Estudio_1.set('fieldImages', {'Id': 'Range', 'Zona': 'TextEdit', });
lyr_Suelo_Sedimiento_2.set('fieldImages', {'Id': 'Range', 'AÑO': 'Range', 'AREA': 'TextEdit', 'PERIMETRO': 'TextEdit', 'TIPO': 'TextEdit', 'HUMEDAD': 'TextEdit', });
lyr_VEGETACION_3.set('fieldImages', {'Id': 'Range', 'AÑO': 'TextEdit', 'ZONA': 'TextEdit', 'AREA': 'TextEdit', 'PERIMETRO': 'TextEdit', 'UBICACION': 'TextEdit', });
lyr_Vegetacion_Area_Ao_4.set('fieldImages', {'AÑO': 'TextEdit', 'SUM_AREA': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_BORDE_CUERPO_DE_AGUA_5.set('fieldImages', {'Id': 'Range', 'Longitud': 'TextEdit', 'AÑO': 'TextEdit', 'ZONA': 'TextEdit', 'NOMBRE': 'TextEdit', 'UBICACION': 'TextEdit', });
lyr_AREA_CUERPO_DE_AGUA_6.set('fieldImages', {'Id': 'Range', 'AÑO': 'TextEdit', 'AREA': 'TextEdit', 'PERIMETRO': 'TextEdit', 'ZONA': 'TextEdit', 'NOMBRE': 'TextEdit', 'TIPO': 'TextEdit', 'REGIMEN': 'TextEdit', });
lyr_BORDE_DE_RIO_7.set('fieldImages', {'Id': 'Range', 'Longitud': 'TextEdit', 'AÑO': 'TextEdit', 'ZONA': 'TextEdit', 'NOMBRE': 'TextEdit', 'LADO': 'TextEdit', });
lyr_AREA_DE_RIO_8.set('fieldImages', {'Id': 'Range', 'AÑO': 'TextEdit', 'ZONA': 'TextEdit', 'LONGITUD': 'TextEdit', 'AREA': 'TextEdit', 'NOMBRE': 'TextEdit', });
lyr_ReservasCampesinas_9.set('fieldImages', {'OBJECTID_1': '', 'ID_ZRC_C': '', 'NOMBRE_ZON': '', 'CODIGO_DEP': '', 'DEPARTAMEN': '', 'MUNICIPIOS': '', 'TIPO_ACTO': '', 'ACTO_ADMIN': '', 'Año': '', 'Area_HA': '', 'FECHA_CONS': '', 'NUM_HABITA': '', 'TRASLAPE_L': '', 'GlobalID': '', 'Shape_Leng': '', 'Shape_Area': '', });
lyr_Municipios_10.set('fieldImages', {'MpCodigo': '', 'MpNombre': '', 'MpArea': '', 'MpNorma': '', 'MpCategor': '', 'MpAltitud': '', 'Restriccio': '', 'Depto': '', 'SHAPE_Leng': '', 'Shape_Le_1': '', 'Shape_Area': '', });
lyr_ZonaUrbana_11.set('fieldImages', {'COD_DPTO': '', 'COD_MPIO': '', 'COD_CPOB': '', 'COD_SECT': '', 'COD_SECC': '', 'SHAPE_Leng': '', 'SECU_CCDGO': '', 'Shape_Le_1': '', 'Shape_Area': '', });
lyr_RedVial_12.set('fieldImages', {'categoria': '', 'codigotram': '', 'posterefer': '', 'distanciai': '', 'posteref_1': '', 'distanciaf': '', 'nombreruta': '', 'sector': '', 'administra': '', 'grupoadmin': '', 'superficie': '', 'calzada': '', 'ruta': '', 'fuente': '', 'globalid': '', 'nombretram': '', 'created_us': '', 'created_da': '', 'last_edite': '', 'last_edi_1': '', 'territoria': '', 'revisiones': '', 'Shape_Leng': '', });
lyr_ZonaRiesgo_13.set('fieldImages', {'AÑO': '', 'Shape_Leng': '', 'Shape_Area': '', });
lyr_Urb_Riesgo_14.set('fieldImages', {'FID_AREA_D': '', 'AÑO': '', 'FID_Projec': '', 'COD_DPTO': '', 'COD_MPIO': '', 'COD_CPOB': '', 'COD_SECT': '', 'COD_SECC': '', 'SHAPE_Leng': '', 'SECU_CCDGO': '', 'Shape_Le_1': '', 'Shape_Area': '', });
lyr_Urb_Riesgo_COD_CPOB_15.set('fieldImages', {'COD_CPOB': '', 'SUM_Shape_': '', 'Shape_Leng': '', 'Shape_Area': '', });
lyr_ReservaCampesina_Riesgo_16.set('fieldImages', {'FID_AREA_D': '', 'AÑO': '', 'FID_Projec': '', 'OBJECTID_1': '', 'ID_ZRC_C': '', 'NOMBRE_ZON': '', 'CODIGO_DEP': '', 'DEPARTAMEN': '', 'MUNICIPIOS': '', 'TIPO_ACTO': '', 'ACTO_ADMIN': '', 'Año_1': '', 'Area_HA': '', 'FECHA_CONS': '', 'NUM_HABITA': '', 'TRASLAPE_L': '', 'GlobalID': '', 'Shape_Leng': '', 'Shape_Area': '', });
lyr_ReservaCampesina_Riesgo_Ao_17.set('fieldImages', {'AÑO': '', 'SUM_Shape_': '', 'Shape_Leng': '', 'Shape_Area': '', });
lyr_Zona_Estudio_1.set('fieldLabels', {'Id': 'hidden field', 'Zona': 'inline label - always visible', });
lyr_Suelo_Sedimiento_2.set('fieldLabels', {'Id': 'hidden field', 'AÑO': 'inline label - always visible', 'AREA': 'inline label - always visible', 'PERIMETRO': 'hidden field', 'TIPO': 'inline label - always visible', 'HUMEDAD': 'hidden field', });
lyr_VEGETACION_3.set('fieldLabels', {'Id': 'hidden field', 'AÑO': 'inline label - always visible', 'ZONA': 'hidden field', 'AREA': 'inline label - always visible', 'PERIMETRO': 'hidden field', 'UBICACION': 'inline label - always visible', });
lyr_Vegetacion_Area_Ao_4.set('fieldLabels', {'AÑO': 'inline label - always visible', 'SUM_AREA': 'inline label - always visible', 'Shape_Leng': 'hidden field', 'Shape_Area': 'hidden field', });
lyr_BORDE_CUERPO_DE_AGUA_5.set('fieldLabels', {'Id': 'hidden field', 'Longitud': 'inline label - always visible', 'AÑO': 'inline label - always visible', 'ZONA': 'hidden field', 'NOMBRE': 'hidden field', 'UBICACION': 'inline label - always visible', });
lyr_AREA_CUERPO_DE_AGUA_6.set('fieldLabels', {'Id': 'hidden field', 'AÑO': 'inline label - always visible', 'AREA': 'inline label - always visible', 'PERIMETRO': 'hidden field', 'ZONA': 'hidden field', 'NOMBRE': 'inline label - always visible', 'TIPO': 'hidden field', 'REGIMEN': 'hidden field', });
lyr_BORDE_DE_RIO_7.set('fieldLabels', {'Id': 'hidden field', 'Longitud': 'inline label - always visible', 'AÑO': 'inline label - always visible', 'ZONA': 'hidden field', 'NOMBRE': 'hidden field', 'LADO': 'inline label - always visible', });
lyr_AREA_DE_RIO_8.set('fieldLabels', {'Id': 'hidden field', 'AÑO': 'inline label - always visible', 'ZONA': 'hidden field', 'LONGITUD': 'hidden field', 'AREA': 'hidden field', 'NOMBRE': 'inline label - always visible', });
lyr_ReservasCampesinas_9.set('fieldLabels', {'OBJECTID_1': 'hidden field', 'ID_ZRC_C': 'hidden field', 'NOMBRE_ZON': 'hidden field', 'CODIGO_DEP': 'hidden field', 'DEPARTAMEN': 'inline label - always visible', 'MUNICIPIOS': 'inline label - always visible', 'TIPO_ACTO': 'hidden field', 'ACTO_ADMIN': 'hidden field', 'Año': 'inline label - always visible', 'Area_HA': 'hidden field', 'FECHA_CONS': 'hidden field', 'NUM_HABITA': 'inline label - always visible', 'TRASLAPE_L': 'hidden field', 'GlobalID': 'hidden field', 'Shape_Leng': 'hidden field', 'Shape_Area': 'inline label - always visible', });
lyr_Municipios_10.set('fieldLabels', {'MpCodigo': 'hidden field', 'MpNombre': 'inline label - always visible', 'MpArea': 'hidden field', 'MpNorma': 'hidden field', 'MpCategor': 'hidden field', 'MpAltitud': 'hidden field', 'Restriccio': 'hidden field', 'Depto': 'inline label - always visible', 'SHAPE_Leng': 'hidden field', 'Shape_Le_1': 'hidden field', 'Shape_Area': 'inline label - always visible', });
lyr_ZonaUrbana_11.set('fieldLabels', {'COD_DPTO': 'inline label - always visible', 'COD_MPIO': 'hidden field', 'COD_CPOB': 'hidden field', 'COD_SECT': 'hidden field', 'COD_SECC': 'hidden field', 'SHAPE_Leng': 'hidden field', 'SECU_CCDGO': 'hidden field', 'Shape_Le_1': 'hidden field', 'Shape_Area': 'inline label - always visible', });
lyr_RedVial_12.set('fieldLabels', {'categoria': 'hidden field', 'codigotram': 'hidden field', 'posterefer': 'hidden field', 'distanciai': 'hidden field', 'posteref_1': 'hidden field', 'distanciaf': 'hidden field', 'nombreruta': 'hidden field', 'sector': 'hidden field', 'administra': 'hidden field', 'grupoadmin': 'hidden field', 'superficie': 'hidden field', 'calzada': 'hidden field', 'ruta': 'hidden field', 'fuente': 'hidden field', 'globalid': 'hidden field', 'nombretram': 'hidden field', 'created_us': 'hidden field', 'created_da': 'hidden field', 'last_edite': 'hidden field', 'last_edi_1': 'hidden field', 'territoria': 'hidden field', 'revisiones': 'hidden field', 'Shape_Leng': 'inline label - always visible', });
lyr_ZonaRiesgo_13.set('fieldLabels', {'AÑO': 'inline label - always visible', 'Shape_Leng': 'inline label - always visible', 'Shape_Area': 'inline label - always visible', });
lyr_Urb_Riesgo_14.set('fieldLabels', {'FID_AREA_D': 'hidden field', 'AÑO': 'inline label - always visible', 'FID_Projec': 'hidden field', 'COD_DPTO': 'hidden field', 'COD_MPIO': 'hidden field', 'COD_CPOB': 'hidden field', 'COD_SECT': 'hidden field', 'COD_SECC': 'hidden field', 'SHAPE_Leng': 'hidden field', 'SECU_CCDGO': 'hidden field', 'Shape_Le_1': 'hidden field', 'Shape_Area': 'inline label - always visible', });
lyr_Urb_Riesgo_COD_CPOB_15.set('fieldLabels', {'COD_CPOB': 'inline label - always visible', 'SUM_Shape_': 'inline label - always visible', 'Shape_Leng': 'hidden field', 'Shape_Area': 'inline label - always visible', });
lyr_ReservaCampesina_Riesgo_16.set('fieldLabels', {'FID_AREA_D': 'hidden field', 'AÑO': 'inline label - always visible', 'FID_Projec': 'hidden field', 'OBJECTID_1': 'hidden field', 'ID_ZRC_C': 'hidden field', 'NOMBRE_ZON': 'inline label - always visible', 'CODIGO_DEP': 'hidden field', 'DEPARTAMEN': 'hidden field', 'MUNICIPIOS': 'hidden field', 'TIPO_ACTO': 'hidden field', 'ACTO_ADMIN': 'hidden field', 'Año_1': 'hidden field', 'Area_HA': 'hidden field', 'FECHA_CONS': 'hidden field', 'NUM_HABITA': 'hidden field', 'TRASLAPE_L': 'hidden field', 'GlobalID': 'hidden field', 'Shape_Leng': 'hidden field', 'Shape_Area': 'inline label - always visible', });
lyr_ReservaCampesina_Riesgo_Ao_17.set('fieldLabels', {'AÑO': 'inline label - always visible', 'SUM_Shape_': 'inline label - always visible', 'Shape_Leng': 'hidden field', 'Shape_Area': 'inline label - always visible', });
lyr_ReservaCampesina_Riesgo_Ao_17.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});