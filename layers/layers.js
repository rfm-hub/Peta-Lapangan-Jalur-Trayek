var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_BatasAdminDesaKelWonosoboBIG_1 = new ol.format.GeoJSON();
var features_BatasAdminDesaKelWonosoboBIG_1 = format_BatasAdminDesaKelWonosoboBIG_1.readFeatures(json_BatasAdminDesaKelWonosoboBIG_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasAdminDesaKelWonosoboBIG_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasAdminDesaKelWonosoboBIG_1.addFeatures(features_BatasAdminDesaKelWonosoboBIG_1);
var lyr_BatasAdminDesaKelWonosoboBIG_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasAdminDesaKelWonosoboBIG_1, 
                style: style_BatasAdminDesaKelWonosoboBIG_1,
                popuplayertitle: 'Batas Admin DesaKel Wonosobo BIG',
                interactive: true,
                title: '<img src="styles/legend/BatasAdminDesaKelWonosoboBIG_1.png" /> Batas Admin DesaKel Wonosobo BIG'
            });
var format_PetaSKKabupatenProvinsidanNasional_2 = new ol.format.GeoJSON();
var features_PetaSKKabupatenProvinsidanNasional_2 = format_PetaSKKabupatenProvinsidanNasional_2.readFeatures(json_PetaSKKabupatenProvinsidanNasional_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PetaSKKabupatenProvinsidanNasional_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PetaSKKabupatenProvinsidanNasional_2.addFeatures(features_PetaSKKabupatenProvinsidanNasional_2);
var lyr_PetaSKKabupatenProvinsidanNasional_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PetaSKKabupatenProvinsidanNasional_2, 
                style: style_PetaSKKabupatenProvinsidanNasional_2,
                popuplayertitle: 'Peta SK Kabupaten, Provinsi dan Nasional',
                interactive: true,
    title: 'Peta SK Kabupaten, Provinsi dan Nasional<br />\
    <img src="styles/legend/PetaSKKabupatenProvinsidanNasional_2_0.png" /> Jalan Kabupaten<br />\
    <img src="styles/legend/PetaSKKabupatenProvinsidanNasional_2_1.png" /> Nasional<br />\
    <img src="styles/legend/PetaSKKabupatenProvinsidanNasional_2_2.png" /> Provinsi<br />\
    <img src="styles/legend/PetaSKKabupatenProvinsidanNasional_2_3.png" /> <br />'
        });
var format_DATASMP_3 = new ol.format.GeoJSON();
var features_DATASMP_3 = format_DATASMP_3.readFeatures(json_DATASMP_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DATASMP_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DATASMP_3.addFeatures(features_DATASMP_3);
var lyr_DATASMP_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DATASMP_3, 
                style: style_DATASMP_3,
                popuplayertitle: 'DATA SMP',
                interactive: true,
                title: '<img src="styles/legend/DATASMP_3.png" /> DATA SMP'
            });
var format_DATASMA_4 = new ol.format.GeoJSON();
var features_DATASMA_4 = format_DATASMA_4.readFeatures(json_DATASMA_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DATASMA_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DATASMA_4.addFeatures(features_DATASMA_4);
var lyr_DATASMA_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DATASMA_4, 
                style: style_DATASMA_4,
                popuplayertitle: 'DATA SMA',
                interactive: true,
                title: '<img src="styles/legend/DATASMA_4.png" /> DATA SMA'
            });
var format_BatasKecamatanubahProyeksi_5 = new ol.format.GeoJSON();
var features_BatasKecamatanubahProyeksi_5 = format_BatasKecamatanubahProyeksi_5.readFeatures(json_BatasKecamatanubahProyeksi_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasKecamatanubahProyeksi_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasKecamatanubahProyeksi_5.addFeatures(features_BatasKecamatanubahProyeksi_5);
var lyr_BatasKecamatanubahProyeksi_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasKecamatanubahProyeksi_5, 
                style: style_BatasKecamatanubahProyeksi_5,
                popuplayertitle: 'Batas Kecamatan ubah Proyeksi',
                interactive: true,
                title: '<img src="styles/legend/BatasKecamatanubahProyeksi_5.png" /> Batas Kecamatan ubah Proyeksi'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_BatasAdminDesaKelWonosoboBIG_1.setVisible(true);lyr_PetaSKKabupatenProvinsidanNasional_2.setVisible(true);lyr_DATASMP_3.setVisible(true);lyr_DATASMA_4.setVisible(true);lyr_BatasKecamatanubahProyeksi_5.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_BatasAdminDesaKelWonosoboBIG_1,lyr_PetaSKKabupatenProvinsidanNasional_2,lyr_DATASMP_3,lyr_DATASMA_4,lyr_BatasKecamatanubahProyeksi_5];
lyr_BatasAdminDesaKelWonosoboBIG_1.set('fieldAliases', {'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', });
lyr_PetaSKKabupatenProvinsidanNasional_2.set('fieldAliases', {'Fungsi': 'Fungsi', 'Nama_Ruas': 'Nama_Ruas', 'Status': 'Status', 'Tahun': 'Tahun', 'No_Ruas': 'No_Ruas', 'Sumber': 'Sumber', 'NM_Ruas': 'NM_Ruas', 'Thn_Data': 'Thn_Data', 'Mendukung': 'Mendukung', 'Ura_Dukung': 'Ura_Dukung', 'Kd_Bd_PU': 'Kd_Bd_PU', 'Kd_Jns_Inf': 'Kd_Jns_Inf', 'Kd_Inf': 'Kd_Inf', 'Propinsi': 'Propinsi', 'Kab_Kot': 'Kab_Kot', 'Kecamatan': 'Kecamatan', 'Desa_Kel': 'Desa_Kel', 'Tk_Ruas_Aw': 'Tk_Ruas_Aw', 'Tk_Ruas_Ak': 'Tk_Ruas_Ak', 'Kd_Patok': 'Kd_Patok', 'Km_Awal': 'Km_Awal', 'Km_Akhir': 'Km_Akhir', 'Nm_Lintas': 'Nm_Lintas', 'Kon_Baik': 'Kon_Baik', 'Kon_Sdg': 'Kon_Sdg', 'Kon_Rgn': 'Kon_Rgn', 'Kon_Rusak': 'Kon_Rusak', 'Kon_Mntp': 'Kon_Mntp', 'Kon_T_Mntp': 'Kon_T_Mntp', 'Panjang': 'Panjang', 'Lbr_Keras': 'Lbr_Keras', 'LHRT': 'LHRT', 'VCR': 'VCR', 'Tipe_Jln': 'Tipe_Jln', 'MST': 'MST', 'Tanah_Kri': 'Tanah_Kri', 'Macadam': 'Macadam', 'Aspal': 'Aspal', 'Rigid': 'Rigid', 'Thn_Pen_Ak': 'Thn_Pen_Ak', 'Jns_Pen': 'Jns_Pen', 'Koord_X_Aw': 'Koord_X_Aw', 'Koord_Y_Aw': 'Koord_Y_Aw', 'Koord_X_Ak': 'Koord_X_Ak', 'Koord_Y_Ak': 'Koord_Y_Ak', 'SHAPE_Leng': 'SHAPE_Leng', 'Tipe_Keras': 'Tipe_Keras', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Le_2': 'Shape_Le_2', 'NMRUAS_BR': 'NMRUAS_BR', 'NORUAS_BR': 'NORUAS_BR', 'FUNGSI_BR': 'FUNGSI_BR', 'Shape_Le_5': 'Shape_Le_5', 'PANJANG_BR': 'PANJANG_BR', 'Panjang_Ja': 'Panjang_Ja', 'layer': 'layer', 'path': 'path', });
lyr_DATASMP_3.set('fieldAliases', {'npsn': 'npsn', 'nama': 'nama', 'bentuk_pen': 'bentuk_pen', 'alamat_jal': 'alamat_jal', 'desa_kelur': 'desa_kelur', 'kode_desa_': 'kode_desa_', 'kecamatan': 'kecamatan', 'kode_kecam': 'kode_kecam', 'kewenangan': 'kewenangan', 'Lintang': 'Lintang', 'Bujur': 'Bujur', 'F12': 'F12', 'Ket_Bahaya': 'Ket_Bahaya', 'Ket_Baha_1': 'Ket_Baha_1', });
lyr_DATASMA_4.set('fieldAliases', {'npsn': 'npsn', 'nama': 'nama', 'bentuk_pen': 'bentuk_pen', 'alamat_jal': 'alamat_jal', 'desa_kelur': 'desa_kelur', 'kode_desa_': 'kode_desa_', 'kecamatan': 'kecamatan', 'kode_kecam': 'kode_kecam', 'kewenangan': 'kewenangan', 'Lintang': 'Lintang', 'Bujur': 'Bujur', 'F12': 'F12', 'Ket_Bahaya': 'Ket_Bahaya', });
lyr_BatasKecamatanubahProyeksi_5.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'WADMKC': 'WADMKC', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'Shape_Area': 'Shape_Area', });
lyr_BatasAdminDesaKelWonosoboBIG_1.set('fieldImages', {'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', });
lyr_PetaSKKabupatenProvinsidanNasional_2.set('fieldImages', {'Fungsi': 'TextEdit', 'Nama_Ruas': 'TextEdit', 'Status': 'TextEdit', 'Tahun': 'TextEdit', 'No_Ruas': 'TextEdit', 'Sumber': 'TextEdit', 'NM_Ruas': 'TextEdit', 'Thn_Data': 'TextEdit', 'Mendukung': 'TextEdit', 'Ura_Dukung': 'TextEdit', 'Kd_Bd_PU': 'TextEdit', 'Kd_Jns_Inf': 'TextEdit', 'Kd_Inf': 'TextEdit', 'Propinsi': 'TextEdit', 'Kab_Kot': 'TextEdit', 'Kecamatan': 'TextEdit', 'Desa_Kel': 'TextEdit', 'Tk_Ruas_Aw': 'TextEdit', 'Tk_Ruas_Ak': 'TextEdit', 'Kd_Patok': 'TextEdit', 'Km_Awal': 'TextEdit', 'Km_Akhir': 'TextEdit', 'Nm_Lintas': 'TextEdit', 'Kon_Baik': 'TextEdit', 'Kon_Sdg': 'TextEdit', 'Kon_Rgn': 'TextEdit', 'Kon_Rusak': 'TextEdit', 'Kon_Mntp': 'TextEdit', 'Kon_T_Mntp': 'TextEdit', 'Panjang': 'TextEdit', 'Lbr_Keras': 'TextEdit', 'LHRT': 'TextEdit', 'VCR': 'TextEdit', 'Tipe_Jln': 'TextEdit', 'MST': 'TextEdit', 'Tanah_Kri': 'TextEdit', 'Macadam': 'TextEdit', 'Aspal': 'TextEdit', 'Rigid': 'TextEdit', 'Thn_Pen_Ak': 'TextEdit', 'Jns_Pen': 'TextEdit', 'Koord_X_Aw': 'TextEdit', 'Koord_Y_Aw': 'TextEdit', 'Koord_X_Ak': 'TextEdit', 'Koord_Y_Ak': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'Tipe_Keras': 'TextEdit', 'Shape_Le_1': 'TextEdit', 'Shape_Le_2': 'TextEdit', 'NMRUAS_BR': 'TextEdit', 'NORUAS_BR': 'TextEdit', 'FUNGSI_BR': 'TextEdit', 'Shape_Le_5': 'TextEdit', 'PANJANG_BR': 'TextEdit', 'Panjang_Ja': 'Range', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_DATASMP_3.set('fieldImages', {'npsn': 'TextEdit', 'nama': 'TextEdit', 'bentuk_pen': 'TextEdit', 'alamat_jal': 'TextEdit', 'desa_kelur': 'TextEdit', 'kode_desa_': 'TextEdit', 'kecamatan': 'TextEdit', 'kode_kecam': 'TextEdit', 'kewenangan': 'TextEdit', 'Lintang': 'TextEdit', 'Bujur': 'TextEdit', 'F12': 'TextEdit', 'Ket_Bahaya': 'TextEdit', 'Ket_Baha_1': 'TextEdit', });
lyr_DATASMA_4.set('fieldImages', {'npsn': 'TextEdit', 'nama': 'TextEdit', 'bentuk_pen': 'TextEdit', 'alamat_jal': 'TextEdit', 'desa_kelur': 'TextEdit', 'kode_desa_': 'TextEdit', 'kecamatan': 'TextEdit', 'kode_kecam': 'TextEdit', 'kewenangan': 'TextEdit', 'Lintang': 'TextEdit', 'Bujur': 'TextEdit', 'F12': 'TextEdit', 'Ket_Bahaya': 'TextEdit', });
lyr_BatasKecamatanubahProyeksi_5.set('fieldImages', {'OBJECTID': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_BatasAdminDesaKelWonosoboBIG_1.set('fieldLabels', {'WADMKC': 'inline label - always visible', 'WADMKD': 'inline label - always visible', });
lyr_PetaSKKabupatenProvinsidanNasional_2.set('fieldLabels', {'Fungsi': 'no label', 'Nama_Ruas': 'no label', 'Status': 'no label', 'Tahun': 'no label', 'No_Ruas': 'no label', 'Sumber': 'no label', 'NM_Ruas': 'no label', 'Thn_Data': 'no label', 'Mendukung': 'no label', 'Ura_Dukung': 'no label', 'Kd_Bd_PU': 'no label', 'Kd_Jns_Inf': 'no label', 'Kd_Inf': 'no label', 'Propinsi': 'no label', 'Kab_Kot': 'no label', 'Kecamatan': 'no label', 'Desa_Kel': 'no label', 'Tk_Ruas_Aw': 'no label', 'Tk_Ruas_Ak': 'no label', 'Kd_Patok': 'no label', 'Km_Awal': 'no label', 'Km_Akhir': 'no label', 'Nm_Lintas': 'no label', 'Kon_Baik': 'no label', 'Kon_Sdg': 'no label', 'Kon_Rgn': 'no label', 'Kon_Rusak': 'no label', 'Kon_Mntp': 'no label', 'Kon_T_Mntp': 'no label', 'Panjang': 'no label', 'Lbr_Keras': 'no label', 'LHRT': 'no label', 'VCR': 'no label', 'Tipe_Jln': 'no label', 'MST': 'no label', 'Tanah_Kri': 'no label', 'Macadam': 'no label', 'Aspal': 'no label', 'Rigid': 'no label', 'Thn_Pen_Ak': 'no label', 'Jns_Pen': 'no label', 'Koord_X_Aw': 'no label', 'Koord_Y_Aw': 'no label', 'Koord_X_Ak': 'no label', 'Koord_Y_Ak': 'no label', 'SHAPE_Leng': 'no label', 'Tipe_Keras': 'no label', 'Shape_Le_1': 'no label', 'Shape_Le_2': 'no label', 'NMRUAS_BR': 'no label', 'NORUAS_BR': 'no label', 'FUNGSI_BR': 'no label', 'Shape_Le_5': 'no label', 'PANJANG_BR': 'inline label - visible with data', 'Panjang_Ja': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_DATASMP_3.set('fieldLabels', {'npsn': 'no label', 'nama': 'inline label - visible with data', 'bentuk_pen': 'no label', 'alamat_jal': 'hidden field', 'desa_kelur': 'no label', 'kode_desa_': 'no label', 'kecamatan': 'no label', 'kode_kecam': 'no label', 'kewenangan': 'no label', 'Lintang': 'no label', 'Bujur': 'no label', 'F12': 'no label', 'Ket_Bahaya': 'no label', 'Ket_Baha_1': 'no label', });
lyr_DATASMA_4.set('fieldLabels', {'npsn': 'no label', 'nama': 'inline label - visible with data', 'bentuk_pen': 'no label', 'alamat_jal': 'no label', 'desa_kelur': 'inline label - always visible', 'kode_desa_': 'no label', 'kecamatan': 'no label', 'kode_kecam': 'no label', 'kewenangan': 'no label', 'Lintang': 'no label', 'Bujur': 'no label', 'F12': 'no label', 'Ket_Bahaya': 'no label', });
lyr_BatasKecamatanubahProyeksi_5.set('fieldLabels', {'OBJECTID': 'no label', 'WADMKC': 'inline label - visible with data', 'WADMKK': 'no label', 'WADMPR': 'no label', 'Shape_Area': 'no label', });
lyr_BatasKecamatanubahProyeksi_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});