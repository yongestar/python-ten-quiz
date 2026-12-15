package cn.study.pythonjournal;
import android.app.Activity;
import android.os.Bundle;
import android.webkit.*;
import android.view.View;
public class Main extends Activity {
 WebView w;
 public void onCreate(Bundle b){super.onCreate(b);getWindow().setStatusBarColor(0xffffffff);getWindow().setNavigationBarColor(0xff111111);getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR);w=new WebView(this);w.getSettings().setJavaScriptEnabled(true);w.getSettings().setDomStorageEnabled(true);w.getSettings().setMediaPlaybackRequiresUserGesture(false);w.getSettings().setAllowContentAccess(false);w.getSettings().setAllowUniversalAccessFromFileURLs(false);w.getSettings().setBlockNetworkLoads(true);w.setWebViewClient(new WebViewClient(){public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r){return true;}});setContentView(w);w.loadUrl("file:///android_asset/index.html");}
 public void onBackPressed(){w.evaluateJavascript("typeof goBack==='function' && goBack()",value->{if(!"true".equals(value))finish();});}
}
