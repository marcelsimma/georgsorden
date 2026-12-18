(function($){
 
jQuery(document).ready(function(){

    
    
    jQuery('#Begleiter').hide();
    jQuery( "#begleiter" ).change(function() 
    {
       
        if(jQuery("#begleiter").val()=="0")
        {
            jQuery('#Begleiter').hide();
        }
        else if(jQuery("#begleiter").val()=="1")
        {
           
            jQuery('#Begleiter').show();
            jQuery("#Begleitperson1").show();	
                       
            jQuery("#Begleitperson2").hide();
            jQuery("#Begleitperson3").hide();
            jQuery("#Begleitperson4").hide();
            jQuery("#Begleitperson5").hide();
            jQuery("#Begleitperson6").hide();
            jQuery("#Begleitperson7").hide();
            jQuery("#Begleitperson8").hide();
            jQuery("#Begleitperson9").hide();
            jQuery("#Begleitperson10").hide();	
        }
        else if(jQuery("#begleiter").val()=="2")
        {
            
            jQuery('#Begleiter').show();
            jQuery("#Begleitperson1").show();                       
            jQuery("#Begleitperson2").show();

            jQuery("#Begleitperson3").hide();
            jQuery("#Begleitperson4").hide();
            jQuery("#Begleitperson5").hide();
            jQuery("#Begleitperson6").hide();
            jQuery("#Begleitperson7").hide();
            jQuery("#Begleitperson8").hide();
            jQuery("#Begleitperson9").hide();
            jQuery("#Begleitperson10").hide();

        }
        else if(jQuery("#begleiter").val()=="3")
        {
            
            jQuery('#Begleiter').show();
            jQuery("#Begleitperson1").show();                       
            jQuery("#Begleitperson2").show();
            jQuery("#Begleitperson3").show();

            jQuery("#Begleitperson4").hide();
            jQuery("#Begleitperson5").hide();
            jQuery("#Begleitperson6").hide();
            jQuery("#Begleitperson7").hide();
            jQuery("#Begleitperson8").hide();
            jQuery("#Begleitperson9").hide();
            jQuery("#Begleitperson10").hide();

        }
        else if(jQuery("#begleiter").val()=="4")
        {
            
            jQuery('#Begleiter').show();
            jQuery("#Begleitperson1").show();	                       
            jQuery("#Begleitperson2").show();
            jQuery("#Begleitperson3").show();
            jQuery("#Begleitperson4").show();

            jQuery("#Begleitperson5").hide();
            jQuery("#Begleitperson6").hide();
            jQuery("#Begleitperson7").hide();
            jQuery("#Begleitperson8").hide();
            jQuery("#Begleitperson9").hide();
            jQuery("#Begleitperson10").hide();


        }
        else if(jQuery("#begleiter").val()=="5")
        {
            
            jQuery('#Begleiter').show();
            jQuery("#Begleitperson1").show();                       
            jQuery("#Begleitperson2").show();
            jQuery("#Begleitperson3").show();
            jQuery("#Begleitperson4").show();
            jQuery("#Begleitperson5").show();

            jQuery("#Begleitperson6").hide();
            jQuery("#Begleitperson7").hide();
            jQuery("#Begleitperson8").hide();
            jQuery("#Begleitperson9").hide();
            jQuery("#Begleitperson10").hide();


        }
        else if(jQuery("#begleiter").val()=="6")
        {
            
            jQuery('#Begleiter').show();
            jQuery("#Begleitperson1").show();	                       
            jQuery("#Begleitperson2").show();
            jQuery("#Begleitperson3").show();
            jQuery("#Begleitperson4").show();
            jQuery("#Begleitperson5").show();
            jQuery("#Begleitperson6").show();

            jQuery("#Begleitperson7").hide();
            jQuery("#Begleitperson8").hide();
            jQuery("#Begleitperson9").hide();
            jQuery("#Begleitperson10").hide();

        }
        else if(jQuery("#begleiter").val()=="7")
        {
            
            jQuery('#Begleiter').show();
            jQuery("#Begleitperson1").show();                       
            jQuery("#Begleitperson2").show();
            jQuery("#Begleitperson3").show();
            jQuery("#Begleitperson4").show();
            jQuery("#Begleitperson5").show();
            jQuery("#Begleitperson6").show();
            jQuery("#Begleitperson7").show();

            jQuery("#Begleitperson8").hide();
            jQuery("#Begleitperson9").hide();
            jQuery("#Begleitperson10").hide();

        }
        else if(jQuery("#begleiter").val()=="8")
        {
            
            jQuery('#Begleiter').show();
            jQuery("#Begleitperson1").show();                       
            jQuery("#Begleitperson2").show();
            jQuery("#Begleitperson3").show();
            jQuery("#Begleitperson4").show();
            jQuery("#Begleitperson5").show();
            jQuery("#Begleitperson6").show();
            jQuery("#Begleitperson7").show();
            jQuery("#Begleitperson8").show();

            jQuery("#Begleitperson9").hide();
            jQuery("#Begleitperson10").hide();

        }
        else if(jQuery("#begleiter").val()=="9")
        {
            
            jQuery('#Begleiter').show();
            jQuery("#Begleitperson1").show();                       
            jQuery("#Begleitperson2").show();
            jQuery("#Begleitperson3").show();
            jQuery("#Begleitperson4").show();
            jQuery("#Begleitperson5").show();
            jQuery("#Begleitperson6").show();
            jQuery("#Begleitperson7").show();
            jQuery("#Begleitperson8").show();
            jQuery("#Begleitperson9").show();


            jQuery("#Begleitperson10").hide();

        }
        else if(jQuery("#begleiter").val()=="10")
        {
            
            jQuery('#Begleiter').show();
            jQuery("#Begleitperson1").show();                       
            jQuery("#Begleitperson2").show();
            jQuery("#Begleitperson3").show();
            jQuery("#Begleitperson4").show();
            jQuery("#Begleitperson5").show();
            jQuery("#Begleitperson6").show();
            jQuery("#Begleitperson7").show();
            jQuery("#Begleitperson8").show();
            jQuery("#Begleitperson9").show();
            jQuery("#Begleitperson10").show();


        }

    })
});

})(jQuery);
