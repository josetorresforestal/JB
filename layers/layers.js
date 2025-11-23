var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Humedales_1 = new ol.format.GeoJSON();
var features_Humedales_1 = format_Humedales_1.readFeatures(json_Humedales_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Humedales_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Humedales_1.addFeatures(features_Humedales_1);
var lyr_Humedales_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Humedales_1, 
                style: style_Humedales_1,
                popuplayertitle: 'Humedales',
                interactive: true,
                title: '<img src="styles/legend/Humedales_1.png" /> Humedales'
            });
var format_Localidades_2 = new ol.format.GeoJSON();
var features_Localidades_2 = format_Localidades_2.readFeatures(json_Localidades_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Localidades_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Localidades_2.addFeatures(features_Localidades_2);
var lyr_Localidades_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Localidades_2, 
                style: style_Localidades_2,
                popuplayertitle: 'Localidades',
                interactive: true,
                title: '<img src="styles/legend/Localidades_2.png" /> Localidades'
            });
var format_AntonioNario_3 = new ol.format.GeoJSON();
var features_AntonioNario_3 = format_AntonioNario_3.readFeatures(json_AntonioNario_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AntonioNario_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AntonioNario_3.addFeatures(features_AntonioNario_3);
var lyr_AntonioNario_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AntonioNario_3, 
                style: style_AntonioNario_3,
                popuplayertitle: 'Antonio Nariño',
                interactive: true,
                title: '<img src="styles/legend/AntonioNario_3.png" /> Antonio Nariño'
            });
var format_Barriosunidos_4 = new ol.format.GeoJSON();
var features_Barriosunidos_4 = format_Barriosunidos_4.readFeatures(json_Barriosunidos_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Barriosunidos_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Barriosunidos_4.addFeatures(features_Barriosunidos_4);
var lyr_Barriosunidos_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Barriosunidos_4, 
                style: style_Barriosunidos_4,
                popuplayertitle: 'Barrios unidos',
                interactive: true,
                title: '<img src="styles/legend/Barriosunidos_4.png" /> Barrios unidos'
            });
var format_Bosa_5 = new ol.format.GeoJSON();
var features_Bosa_5 = format_Bosa_5.readFeatures(json_Bosa_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Bosa_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Bosa_5.addFeatures(features_Bosa_5);
var lyr_Bosa_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Bosa_5, 
                style: style_Bosa_5,
                popuplayertitle: 'Bosa',
                interactive: true,
                title: '<img src="styles/legend/Bosa_5.png" /> Bosa'
            });
var format_Candelaria_6 = new ol.format.GeoJSON();
var features_Candelaria_6 = format_Candelaria_6.readFeatures(json_Candelaria_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Candelaria_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Candelaria_6.addFeatures(features_Candelaria_6);
var lyr_Candelaria_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Candelaria_6, 
                style: style_Candelaria_6,
                popuplayertitle: 'Candelaria',
                interactive: true,
                title: '<img src="styles/legend/Candelaria_6.png" /> Candelaria'
            });
var format_Chapinero_7 = new ol.format.GeoJSON();
var features_Chapinero_7 = format_Chapinero_7.readFeatures(json_Chapinero_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Chapinero_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Chapinero_7.addFeatures(features_Chapinero_7);
var lyr_Chapinero_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Chapinero_7, 
                style: style_Chapinero_7,
                popuplayertitle: 'Chapinero',
                interactive: true,
                title: '<img src="styles/legend/Chapinero_7.png" /> Chapinero'
            });
var format_CiudadBolivar_8 = new ol.format.GeoJSON();
var features_CiudadBolivar_8 = format_CiudadBolivar_8.readFeatures(json_CiudadBolivar_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CiudadBolivar_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CiudadBolivar_8.addFeatures(features_CiudadBolivar_8);
var lyr_CiudadBolivar_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CiudadBolivar_8, 
                style: style_CiudadBolivar_8,
                popuplayertitle: 'Ciudad Bolivar',
                interactive: true,
                title: '<img src="styles/legend/CiudadBolivar_8.png" /> Ciudad Bolivar'
            });
var format_Engativa_9 = new ol.format.GeoJSON();
var features_Engativa_9 = format_Engativa_9.readFeatures(json_Engativa_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Engativa_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Engativa_9.addFeatures(features_Engativa_9);
var lyr_Engativa_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Engativa_9, 
                style: style_Engativa_9,
                popuplayertitle: 'Engativa',
                interactive: true,
                title: '<img src="styles/legend/Engativa_9.png" /> Engativa'
            });
var format_Kennedy_10 = new ol.format.GeoJSON();
var features_Kennedy_10 = format_Kennedy_10.readFeatures(json_Kennedy_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kennedy_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Kennedy_10.addFeatures(features_Kennedy_10);
var lyr_Kennedy_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Kennedy_10, 
                style: style_Kennedy_10,
                popuplayertitle: 'Kennedy',
                interactive: true,
                title: '<img src="styles/legend/Kennedy_10.png" /> Kennedy'
            });
var format_Fontibon_11 = new ol.format.GeoJSON();
var features_Fontibon_11 = format_Fontibon_11.readFeatures(json_Fontibon_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Fontibon_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Fontibon_11.addFeatures(features_Fontibon_11);
var lyr_Fontibon_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Fontibon_11, 
                style: style_Fontibon_11,
                popuplayertitle: 'Fontibon',
                interactive: true,
                title: '<img src="styles/legend/Fontibon_11.png" /> Fontibon'
            });
var format_Martires_12 = new ol.format.GeoJSON();
var features_Martires_12 = format_Martires_12.readFeatures(json_Martires_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Martires_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Martires_12.addFeatures(features_Martires_12);
var lyr_Martires_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Martires_12, 
                style: style_Martires_12,
                popuplayertitle: 'Martires',
                interactive: true,
                title: '<img src="styles/legend/Martires_12.png" /> Martires'
            });
var format_PuenteAranda_13 = new ol.format.GeoJSON();
var features_PuenteAranda_13 = format_PuenteAranda_13.readFeatures(json_PuenteAranda_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PuenteAranda_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PuenteAranda_13.addFeatures(features_PuenteAranda_13);
var lyr_PuenteAranda_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PuenteAranda_13, 
                style: style_PuenteAranda_13,
                popuplayertitle: 'Puente Aranda',
                interactive: true,
                title: '<img src="styles/legend/PuenteAranda_13.png" /> Puente Aranda'
            });
var format_RUUU_14 = new ol.format.GeoJSON();
var features_RUUU_14 = format_RUUU_14.readFeatures(json_RUUU_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RUUU_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RUUU_14.addFeatures(features_RUUU_14);
var lyr_RUUU_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RUUU_14, 
                style: style_RUUU_14,
                popuplayertitle: 'RUUU',
                interactive: true,
                title: '<img src="styles/legend/RUUU_14.png" /> RUUU'
            });
var format_SanCristobal_15 = new ol.format.GeoJSON();
var features_SanCristobal_15 = format_SanCristobal_15.readFeatures(json_SanCristobal_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SanCristobal_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SanCristobal_15.addFeatures(features_SanCristobal_15);
var lyr_SanCristobal_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SanCristobal_15, 
                style: style_SanCristobal_15,
                popuplayertitle: 'San Cristobal',
                interactive: true,
                title: '<img src="styles/legend/SanCristobal_15.png" /> San Cristobal'
            });
var format_Santafe_16 = new ol.format.GeoJSON();
var features_Santafe_16 = format_Santafe_16.readFeatures(json_Santafe_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Santafe_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Santafe_16.addFeatures(features_Santafe_16);
var lyr_Santafe_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Santafe_16, 
                style: style_Santafe_16,
                popuplayertitle: 'Santafe',
                interactive: true,
                title: '<img src="styles/legend/Santafe_16.png" /> Santafe'
            });
var format_Sumapaz_17 = new ol.format.GeoJSON();
var features_Sumapaz_17 = format_Sumapaz_17.readFeatures(json_Sumapaz_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sumapaz_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sumapaz_17.addFeatures(features_Sumapaz_17);
var lyr_Sumapaz_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sumapaz_17, 
                style: style_Sumapaz_17,
                popuplayertitle: 'Sumapaz',
                interactive: true,
                title: '<img src="styles/legend/Sumapaz_17.png" /> Sumapaz'
            });
var format_Suba_18 = new ol.format.GeoJSON();
var features_Suba_18 = format_Suba_18.readFeatures(json_Suba_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Suba_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Suba_18.addFeatures(features_Suba_18);
var lyr_Suba_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Suba_18, 
                style: style_Suba_18,
                popuplayertitle: 'Suba',
                interactive: true,
                title: '<img src="styles/legend/Suba_18.png" /> Suba'
            });
var format_Teusaquillo_19 = new ol.format.GeoJSON();
var features_Teusaquillo_19 = format_Teusaquillo_19.readFeatures(json_Teusaquillo_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Teusaquillo_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Teusaquillo_19.addFeatures(features_Teusaquillo_19);
var lyr_Teusaquillo_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Teusaquillo_19, 
                style: style_Teusaquillo_19,
                popuplayertitle: 'Teusaquillo',
                interactive: true,
                title: '<img src="styles/legend/Teusaquillo_19.png" /> Teusaquillo'
            });
var format_Tunjuelito_20 = new ol.format.GeoJSON();
var features_Tunjuelito_20 = format_Tunjuelito_20.readFeatures(json_Tunjuelito_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Tunjuelito_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Tunjuelito_20.addFeatures(features_Tunjuelito_20);
var lyr_Tunjuelito_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Tunjuelito_20, 
                style: style_Tunjuelito_20,
                popuplayertitle: 'Tunjuelito',
                interactive: true,
                title: '<img src="styles/legend/Tunjuelito_20.png" /> Tunjuelito'
            });
var format_Usme_21 = new ol.format.GeoJSON();
var features_Usme_21 = format_Usme_21.readFeatures(json_Usme_21, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Usme_21 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Usme_21.addFeatures(features_Usme_21);
var lyr_Usme_21 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Usme_21, 
                style: style_Usme_21,
                popuplayertitle: 'Usme',
                interactive: true,
                title: '<img src="styles/legend/Usme_21.png" /> Usme'
            });
var format_Usaquen_22 = new ol.format.GeoJSON();
var features_Usaquen_22 = format_Usaquen_22.readFeatures(json_Usaquen_22, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Usaquen_22 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Usaquen_22.addFeatures(features_Usaquen_22);
var lyr_Usaquen_22 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Usaquen_22, 
                style: style_Usaquen_22,
                popuplayertitle: 'Usaquen',
                interactive: true,
                title: '<img src="styles/legend/Usaquen_22.png" /> Usaquen'
            });
var group_Localidades = new ol.layer.Group({
                                layers: [lyr_AntonioNario_3,lyr_Barriosunidos_4,lyr_Bosa_5,lyr_Candelaria_6,lyr_Chapinero_7,lyr_CiudadBolivar_8,lyr_Engativa_9,lyr_Kennedy_10,lyr_Fontibon_11,lyr_Martires_12,lyr_PuenteAranda_13,lyr_RUUU_14,lyr_SanCristobal_15,lyr_Santafe_16,lyr_Sumapaz_17,lyr_Suba_18,lyr_Teusaquillo_19,lyr_Tunjuelito_20,lyr_Usme_21,lyr_Usaquen_22,],
                                fold: 'close',
                                title: 'Localidades'});

lyr_OpenStreetMap_0.setVisible(true);lyr_Humedales_1.setVisible(true);lyr_Localidades_2.setVisible(true);lyr_AntonioNario_3.setVisible(true);lyr_Barriosunidos_4.setVisible(true);lyr_Bosa_5.setVisible(true);lyr_Candelaria_6.setVisible(true);lyr_Chapinero_7.setVisible(true);lyr_CiudadBolivar_8.setVisible(true);lyr_Engativa_9.setVisible(true);lyr_Kennedy_10.setVisible(true);lyr_Fontibon_11.setVisible(true);lyr_Martires_12.setVisible(true);lyr_PuenteAranda_13.setVisible(true);lyr_RUUU_14.setVisible(true);lyr_SanCristobal_15.setVisible(true);lyr_Santafe_16.setVisible(true);lyr_Sumapaz_17.setVisible(true);lyr_Suba_18.setVisible(true);lyr_Teusaquillo_19.setVisible(true);lyr_Tunjuelito_20.setVisible(true);lyr_Usme_21.setVisible(true);lyr_Usaquen_22.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Humedales_1,lyr_Localidades_2,group_Localidades];
lyr_Humedales_1.set('fieldAliases', {'id': 'id', 'nombre': 'nombre', 'acto_admin': 'acto_admin', 'fecha_acto': 'fecha_acto', 'escala': 'escala', 'estado_pro': 'estado_pro', 'area_ha': 'area_ha', 'fecha_ingr': 'fecha_ingr', 'fecha_reco': 'fecha_reco', 'globalid': 'globalid', 'st_area_sh': 'st_area_sh', 'st_perimet': 'st_perimet', });
lyr_Localidades_2.set('fieldAliases', {'LocNombre': 'LocNombre', 'LocAAdmini': 'LocAAdmini', 'LocArea': 'LocArea', 'LocCodigo': 'LocCodigo', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_AntonioNario_3.set('fieldAliases', {'Localidad': 'Localidad', 'Tipología': 'Tipología', 'Eje temáti': 'Eje temáti', 'Barrio': 'Barrio', 'Y': 'Y', 'X': 'X', 'Tipologia': 'Tipologia', });
lyr_Barriosunidos_4.set('fieldAliases', {'Localidad': 'Localidad', 'Tipología': 'Tipología', 'Eje temáti': 'Eje temáti', 'Barrio': 'Barrio', 'Y': 'Y', 'X': 'X', 'Tipologia': 'Tipologia', });
lyr_Bosa_5.set('fieldAliases', {'Localidad': 'Localidad', 'Tipología': 'Tipología', 'Eje temáti': 'Eje temáti', 'Barrio': 'Barrio', 'Y': 'Y', 'X': 'X', 'Tipologia': 'Tipologia', });
lyr_Candelaria_6.set('fieldAliases', {'Localidad': 'Localidad', 'Tipología': 'Tipología', 'Eje temáti': 'Eje temáti', 'Barrio': 'Barrio', 'Y': 'Y', 'X': 'X', 'Tipologia': 'Tipologia', });
lyr_Chapinero_7.set('fieldAliases', {'Localidad': 'Localidad', 'Tipología': 'Tipología', 'Eje temáti': 'Eje temáti', 'Barrio': 'Barrio', 'Y': 'Y', 'X': 'X', 'Tipologia': 'Tipologia', });
lyr_CiudadBolivar_8.set('fieldAliases', {'Localidad': 'Localidad', 'Tipología': 'Tipología', 'Eje temáti': 'Eje temáti', 'Barrio': 'Barrio', 'Y': 'Y', 'X': 'X', 'Tipologia': 'Tipologia', });
lyr_Engativa_9.set('fieldAliases', {'Localidad': 'Localidad', 'Tipología': 'Tipología', 'Eje temáti': 'Eje temáti', 'Barrio': 'Barrio', 'Y': 'Y', 'X': 'X', 'Tipologia': 'Tipologia', });
lyr_Kennedy_10.set('fieldAliases', {'Localidad': 'Localidad', 'Tipología': 'Tipología', 'Eje temáti': 'Eje temáti', 'Barrio': 'Barrio', 'Y': 'Y', 'X': 'X', 'Tipologia': 'Tipologia', });
lyr_Fontibon_11.set('fieldAliases', {'Localidad': 'Localidad', 'Tipología': 'Tipología', 'Eje temáti': 'Eje temáti', 'Barrio': 'Barrio', 'Y': 'Y', 'X': 'X', 'Tipologia': 'Tipologia', });
lyr_Martires_12.set('fieldAliases', {'Localidad': 'Localidad', 'Tipología': 'Tipología', 'Eje temáti': 'Eje temáti', 'Barrio': 'Barrio', 'Y': 'Y', 'X': 'X', 'Tipologia': 'Tipologia', });
lyr_PuenteAranda_13.set('fieldAliases', {'Localidad': 'Localidad', 'Tipología': 'Tipología', 'Eje temáti': 'Eje temáti', 'Barrio': 'Barrio', 'Y': 'Y', 'X': 'X', 'Tipologia': 'Tipologia', });
lyr_RUUU_14.set('fieldAliases', {'Localidad': 'Localidad', 'Tipología': 'Tipología', 'Eje temáti': 'Eje temáti', 'Barrio': 'Barrio', 'Y': 'Y', 'X': 'X', 'Tipologia': 'Tipologia', });
lyr_SanCristobal_15.set('fieldAliases', {'Localidad': 'Localidad', 'Tipología': 'Tipología', 'Eje temáti': 'Eje temáti', 'Barrio': 'Barrio', 'Y': 'Y', 'X': 'X', 'Tipologia': 'Tipologia', });
lyr_Santafe_16.set('fieldAliases', {'Localidad': 'Localidad', 'Tipología': 'Tipología', 'Eje temáti': 'Eje temáti', 'Barrio': 'Barrio', 'Y': 'Y', 'X': 'X', 'Tipologia': 'Tipologia', });
lyr_Sumapaz_17.set('fieldAliases', {'Localidad': 'Localidad', 'Tipología': 'Tipología', 'Eje temát': 'Eje temát', 'Barrio': 'Barrio', 'Y': 'Y', 'X': 'X', 'Tipologia': 'Tipologia', });
lyr_Suba_18.set('fieldAliases', {'Localidad': 'Localidad', 'Tipología': 'Tipología', 'Eje temáti': 'Eje temáti', 'Barrio': 'Barrio', 'Y': 'Y', 'X': 'X', 'Tipologia': 'Tipologia', });
lyr_Teusaquillo_19.set('fieldAliases', {'Localidad': 'Localidad', 'Tipología': 'Tipología', 'Eje temát': 'Eje temát', 'Barrio': 'Barrio', 'Y': 'Y', 'X': 'X', 'Tipologia': 'Tipologia', });
lyr_Tunjuelito_20.set('fieldAliases', {'Localidad': 'Localidad', 'Tipología': 'Tipología', 'Eje temát': 'Eje temát', 'Barrio': 'Barrio', 'Y': 'Y', 'X': 'X', 'Tipologia': 'Tipologia', });
lyr_Usme_21.set('fieldAliases', {'Localidad': 'Localidad', 'Tipología': 'Tipología', 'Eje temát': 'Eje temát', 'Barrio': 'Barrio', 'Y': 'Y', 'X': 'X', 'Tipologia': 'Tipologia', });
lyr_Usaquen_22.set('fieldAliases', {'Localidad': 'Localidad', 'Tipología de grupo': 'Tipología de grupo', 'Eje temático': 'Eje temático', 'Barrio': 'Barrio', 'Y': 'Y', 'X': 'X', 'Tipologia de grupo II': 'Tipologia de grupo II', });
lyr_Humedales_1.set('fieldImages', {'id': 'TextEdit', 'nombre': 'TextEdit', 'acto_admin': 'TextEdit', 'fecha_acto': 'DateTime', 'escala': 'TextEdit', 'estado_pro': 'TextEdit', 'area_ha': 'TextEdit', 'fecha_ingr': 'DateTime', 'fecha_reco': 'DateTime', 'globalid': 'TextEdit', 'st_area_sh': 'TextEdit', 'st_perimet': 'TextEdit', });
lyr_Localidades_2.set('fieldImages', {'LocNombre': 'TextEdit', 'LocAAdmini': 'TextEdit', 'LocArea': 'TextEdit', 'LocCodigo': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_AntonioNario_3.set('fieldImages', {'Localidad': '', 'Tipología': '', 'Eje temáti': '', 'Barrio': '', 'Y': '', 'X': '', 'Tipologia': '', });
lyr_Barriosunidos_4.set('fieldImages', {'Localidad': '', 'Tipología': '', 'Eje temáti': '', 'Barrio': '', 'Y': '', 'X': '', 'Tipologia': '', });
lyr_Bosa_5.set('fieldImages', {'Localidad': '', 'Tipología': '', 'Eje temáti': '', 'Barrio': '', 'Y': '', 'X': '', 'Tipologia': '', });
lyr_Candelaria_6.set('fieldImages', {'Localidad': '', 'Tipología': '', 'Eje temáti': '', 'Barrio': '', 'Y': '', 'X': '', 'Tipologia': '', });
lyr_Chapinero_7.set('fieldImages', {'Localidad': '', 'Tipología': '', 'Eje temáti': '', 'Barrio': '', 'Y': '', 'X': '', 'Tipologia': '', });
lyr_CiudadBolivar_8.set('fieldImages', {'Localidad': '', 'Tipología': '', 'Eje temáti': '', 'Barrio': '', 'Y': '', 'X': '', 'Tipologia': '', });
lyr_Engativa_9.set('fieldImages', {'Localidad': '', 'Tipología': '', 'Eje temáti': '', 'Barrio': '', 'Y': '', 'X': '', 'Tipologia': '', });
lyr_Kennedy_10.set('fieldImages', {'Localidad': '', 'Tipología': '', 'Eje temáti': '', 'Barrio': '', 'Y': '', 'X': '', 'Tipologia': '', });
lyr_Fontibon_11.set('fieldImages', {'Localidad': '', 'Tipología': '', 'Eje temáti': '', 'Barrio': '', 'Y': '', 'X': '', 'Tipologia': '', });
lyr_Martires_12.set('fieldImages', {'Localidad': '', 'Tipología': '', 'Eje temáti': '', 'Barrio': '', 'Y': '', 'X': '', 'Tipologia': '', });
lyr_PuenteAranda_13.set('fieldImages', {'Localidad': '', 'Tipología': '', 'Eje temáti': '', 'Barrio': '', 'Y': '', 'X': '', 'Tipologia': '', });
lyr_RUUU_14.set('fieldImages', {'Localidad': '', 'Tipología': '', 'Eje temáti': '', 'Barrio': '', 'Y': '', 'X': '', 'Tipologia': '', });
lyr_SanCristobal_15.set('fieldImages', {'Localidad': '', 'Tipología': '', 'Eje temáti': '', 'Barrio': '', 'Y': '', 'X': '', 'Tipologia': '', });
lyr_Santafe_16.set('fieldImages', {'Localidad': '', 'Tipología': '', 'Eje temáti': '', 'Barrio': '', 'Y': '', 'X': '', 'Tipologia': '', });
lyr_Sumapaz_17.set('fieldImages', {'Localidad': '', 'Tipología': '', 'Eje temát': '', 'Barrio': '', 'Y': '', 'X': '', 'Tipologia': '', });
lyr_Suba_18.set('fieldImages', {'Localidad': '', 'Tipología': '', 'Eje temáti': '', 'Barrio': '', 'Y': '', 'X': '', 'Tipologia': '', });
lyr_Teusaquillo_19.set('fieldImages', {'Localidad': '', 'Tipología': '', 'Eje temát': '', 'Barrio': '', 'Y': '', 'X': '', 'Tipologia': '', });
lyr_Tunjuelito_20.set('fieldImages', {'Localidad': '', 'Tipología': '', 'Eje temát': '', 'Barrio': '', 'Y': '', 'X': '', 'Tipologia': '', });
lyr_Usme_21.set('fieldImages', {'Localidad': '', 'Tipología': '', 'Eje temát': '', 'Barrio': '', 'Y': '', 'X': '', 'Tipologia': '', });
lyr_Usaquen_22.set('fieldImages', {'Localidad': '', 'Tipología de grupo': '', 'Eje temático': '', 'Barrio': '', 'Y': '', 'X': '', 'Tipologia de grupo II': '', });
lyr_Humedales_1.set('fieldLabels', {'id': 'no label', 'nombre': 'no label', 'acto_admin': 'no label', 'fecha_acto': 'no label', 'escala': 'no label', 'estado_pro': 'no label', 'area_ha': 'no label', 'fecha_ingr': 'no label', 'fecha_reco': 'no label', 'globalid': 'no label', 'st_area_sh': 'no label', 'st_perimet': 'no label', });
lyr_Localidades_2.set('fieldLabels', {'LocNombre': 'no label', 'LocAAdmini': 'no label', 'LocArea': 'no label', 'LocCodigo': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_AntonioNario_3.set('fieldLabels', {'Localidad': 'no label', 'Tipología': 'no label', 'Eje temáti': 'no label', 'Barrio': 'no label', 'Y': 'no label', 'X': 'no label', 'Tipologia': 'no label', });
lyr_Barriosunidos_4.set('fieldLabels', {'Localidad': 'no label', 'Tipología': 'no label', 'Eje temáti': 'no label', 'Barrio': 'no label', 'Y': 'no label', 'X': 'no label', 'Tipologia': 'no label', });
lyr_Bosa_5.set('fieldLabels', {'Localidad': 'no label', 'Tipología': 'no label', 'Eje temáti': 'no label', 'Barrio': 'no label', 'Y': 'no label', 'X': 'no label', 'Tipologia': 'no label', });
lyr_Candelaria_6.set('fieldLabels', {'Localidad': 'no label', 'Tipología': 'no label', 'Eje temáti': 'no label', 'Barrio': 'no label', 'Y': 'no label', 'X': 'no label', 'Tipologia': 'no label', });
lyr_Chapinero_7.set('fieldLabels', {'Localidad': 'no label', 'Tipología': 'no label', 'Eje temáti': 'no label', 'Barrio': 'no label', 'Y': 'no label', 'X': 'no label', 'Tipologia': 'no label', });
lyr_CiudadBolivar_8.set('fieldLabels', {'Localidad': 'no label', 'Tipología': 'no label', 'Eje temáti': 'no label', 'Barrio': 'no label', 'Y': 'no label', 'X': 'no label', 'Tipologia': 'no label', });
lyr_Engativa_9.set('fieldLabels', {'Localidad': 'no label', 'Tipología': 'no label', 'Eje temáti': 'no label', 'Barrio': 'no label', 'Y': 'no label', 'X': 'no label', 'Tipologia': 'no label', });
lyr_Kennedy_10.set('fieldLabels', {'Localidad': 'no label', 'Tipología': 'no label', 'Eje temáti': 'no label', 'Barrio': 'no label', 'Y': 'no label', 'X': 'no label', 'Tipologia': 'no label', });
lyr_Fontibon_11.set('fieldLabels', {'Localidad': 'no label', 'Tipología': 'no label', 'Eje temáti': 'no label', 'Barrio': 'no label', 'Y': 'no label', 'X': 'no label', 'Tipologia': 'no label', });
lyr_Martires_12.set('fieldLabels', {'Localidad': 'no label', 'Tipología': 'no label', 'Eje temáti': 'no label', 'Barrio': 'no label', 'Y': 'no label', 'X': 'no label', 'Tipologia': 'no label', });
lyr_PuenteAranda_13.set('fieldLabels', {'Localidad': 'no label', 'Tipología': 'no label', 'Eje temáti': 'no label', 'Barrio': 'no label', 'Y': 'no label', 'X': 'no label', 'Tipologia': 'no label', });
lyr_RUUU_14.set('fieldLabels', {'Localidad': 'no label', 'Tipología': 'no label', 'Eje temáti': 'no label', 'Barrio': 'no label', 'Y': 'no label', 'X': 'no label', 'Tipologia': 'no label', });
lyr_SanCristobal_15.set('fieldLabels', {'Localidad': 'no label', 'Tipología': 'no label', 'Eje temáti': 'no label', 'Barrio': 'no label', 'Y': 'no label', 'X': 'no label', 'Tipologia': 'no label', });
lyr_Santafe_16.set('fieldLabels', {'Localidad': 'no label', 'Tipología': 'no label', 'Eje temáti': 'no label', 'Barrio': 'no label', 'Y': 'no label', 'X': 'no label', 'Tipologia': 'no label', });
lyr_Sumapaz_17.set('fieldLabels', {'Localidad': 'no label', 'Tipología': 'no label', 'Eje temát': 'no label', 'Barrio': 'no label', 'Y': 'no label', 'X': 'no label', 'Tipologia': 'no label', });
lyr_Suba_18.set('fieldLabels', {'Localidad': 'no label', 'Tipología': 'no label', 'Eje temáti': 'no label', 'Barrio': 'no label', 'Y': 'no label', 'X': 'no label', 'Tipologia': 'no label', });
lyr_Teusaquillo_19.set('fieldLabels', {'Localidad': 'no label', 'Tipología': 'no label', 'Eje temát': 'no label', 'Barrio': 'no label', 'Y': 'no label', 'X': 'no label', 'Tipologia': 'no label', });
lyr_Tunjuelito_20.set('fieldLabels', {'Localidad': 'no label', 'Tipología': 'no label', 'Eje temát': 'no label', 'Barrio': 'no label', 'Y': 'no label', 'X': 'no label', 'Tipologia': 'no label', });
lyr_Usme_21.set('fieldLabels', {'Localidad': 'no label', 'Tipología': 'no label', 'Eje temát': 'no label', 'Barrio': 'no label', 'Y': 'no label', 'X': 'no label', 'Tipologia': 'no label', });
lyr_Usaquen_22.set('fieldLabels', {'Localidad': 'inline label - visible with data', 'Tipología de grupo': 'no label', 'Eje temático': 'no label', 'Barrio': 'no label', 'Y': 'no label', 'X': 'inline label - always visible', 'Tipologia de grupo II': 'no label', });
lyr_Usaquen_22.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});